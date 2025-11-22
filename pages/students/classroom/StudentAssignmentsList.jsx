import { Card } from "flowbite-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { GET } from "../../../utils/request";
import toastMessage from "../../../utils/toast";

export default function StudentAssignmentsList({ classroom }) {
  const [assignments, setAssignments] = useState(null);
  const [filteredAssignments, setFilteredAssignments] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [weeks, setWeeks] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedWeek, setSelectedWeek] = useState("");

  const params = useParams();
  const navigate = useNavigate();

  document.title = "Assignments - SchoolMummy";

  useEffect(() => {
    GET({
      url: "/student/assignments",
      params: { classroom_id: classroom?.id },
    })
      .then((res) => {
        if (res.status === "success") {
          setAssignments(res.assignments);
          setFilteredAssignments(res.assignments);

          // unique + sorted subjects
          const subjMap = new Map();
          res.assignments.forEach((a) => {
            if (a.subject && a.subject.id) {
              subjMap.set(String(a.subject.id), {
                id: String(a.subject.id),
                name: a.subject.name,
              });
            }
          });
          const subj = Array.from(subjMap.values()).sort((a, b) =>
            a.name.localeCompare(b.name)
          );

          // unique + sorted weeks
          const wks = [
            ...new Set(
              res.assignments.map((a) => String(a.week)).filter(Boolean)
            ),
          ].sort((a, b) => Number(a) - Number(b));

          setSubjects(subj);
          setWeeks(wks);
        } else {
          toastMessage("error", res.error);
        }
      })
      .catch((err) => toastMessage("error", err));
  }, []);

  useEffect(() => {
    if (assignments) {
      setFilteredAssignments(
        assignments.filter((a) => {
          return (
            (!selectedSubject || String(a.subject?.id) === selectedSubject) &&
            (!selectedWeek || String(a.week) === selectedWeek)
          );
        })
      );
    }
  }, [assignments, selectedSubject, selectedWeek]);

  const getStatus = (assignment) => {
    const now = new Date();
    const dueDate = new Date(assignment.due_date);

    if (assignment.submitted) {
      return { label: "Submitted", color: "text-green-600" };
    } else if (dueDate < now) {
      return { label: "Overdue", color: "text-red-600" };
    } else {
      return { label: "Pending", color: "text-yellow-600" };
    }
  };

  return (
    <section className="md:p-5 p-2">
      <div className="container pb-3">
        <span className="text-sm font-semibold">Assignments</span>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="border rounded px-3 py-2 text-sm"
        >
          <option value="">All Subjects</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          value={selectedWeek}
          onChange={(e) => setSelectedWeek(e.target.value)}
          className="border rounded px-3 py-2 text-sm"
        >
          <option value="">All Weeks</option>
          {weeks.map((w) => (
            <option key={w} value={w}>
              Week {w}
            </option>
          ))}
        </select>
      </div>

      {filteredAssignments != null ? (
        filteredAssignments.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {filteredAssignments.map((a) => {
              const status = getStatus(a);
              return (
                <Card
                  key={a.id}
                  className="flex flex-col justify-between h-full cursor-pointer hover:shadow-lg transition"
                  onClick={() =>
                    navigate(`/classroom/${classroom.id}/assignment/${a.id}`)
                  }
                >
                  <div>
                    <h3 className="font-medium">{a.title}</h3>
                    {a.week && (
                      <p className="text-sm text-gray-500 mt-1">
                        Week {a.week}
                      </p>
                    )}
                    <p className="text-sm text-gray-500">
                      Due:{" "}
                      {new Date(a.due_date).toLocaleString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </p>
                    {a.subject && (
                      <p className="text-sm text-gray-500">
                        Subject: {a.subject.name}
                      </p>
                    )}
                  </div>
                  {/* Status Badge */}
                  <div className="mt-2">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded ${status.color}`}
                    >
                      {status.label}
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-500 text-sm mt-3">No assignments found.</p>
        )
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}
