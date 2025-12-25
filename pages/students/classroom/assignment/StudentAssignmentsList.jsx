import { Card } from "flowbite-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../../../../components/CircularLoading";
import CustomBadge from "../../../../components/CustomBadge";
import { GET } from "../../../../utils/request";
import toastMessage from "../../../../utils/toast";
import { useOutletContext } from "react-router-dom";

export default function StudentAssignmentsList({ profile }) {
  const [assignments, setAssignments] = useState(null);
  const [filteredAssignments, setFilteredAssignments] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [weeks, setWeeks] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedWeek, setSelectedWeek] = useState("");
  const navigate = useNavigate();
  const {schoolProfile}=useOutletContext()
  console.log(schoolProfile)

  document.title = "Assignments - SchoolMummy";

  useEffect(() => {
    GET({
      url: "/student/school/assignments",
      params: { school_id: profile?.school.id,school_class_id:profile.class_profile.school_class.id },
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

    if (assignment.submissions.find((sub) => sub.is_graded)) {
      return { label: "Graded", color: "green" };
    } else if (assignment.submitted) {
      return { label: "Submitted", color: "blue" };
    } else if (dueDate < now) {
      return { label: "Overdue", color: "red" };
    } else {
      return { label: "Pending", color: "yellow" };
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
                  className="flex flex-col justify-between h-full cursor-pointer hover:shadow-lg transition relative"
                  onClick={() =>
                    navigate(`/student-area/school/${profile?.id}/assignment/${a.id}`)
                  }
                >
                  <div className="flex flex-col gap-1">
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
                    {a.subject.name && (
                      <p className="text-sm text-gray-500">
                        Subject: {a.subject.name}
                      </p>
                    )}
                  </div>
                  {/* Status Badge */}
                  <p className="text-xs">
                    <span>Grade:</span>{" "}
                    {a.submissions.find((sub) => sub.is_graded)?.score}{" "}
                  </p>

                  <div className="">
                    <CustomBadge
                      text={status.label}
                      status={"success"}
                      color={status.color}
                    />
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
