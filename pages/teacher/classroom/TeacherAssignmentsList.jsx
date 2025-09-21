import React, { useEffect, useState } from "react";
import { Button, Card } from "flowbite-react";
import { useNavigate, useParams } from "react-router-dom";
import { GET } from "../../../utils/request";
import toastMessage from "../../../utils/toast";
import CircularLoading from "../../../components/CircularLoading";
import { submitRequest } from "../../../utils/submitRequest";
import { useLoadingContext } from "../../../contexts/LoadingContext";

export default function TeacherAssignmentsList() {
  const [assignments, setAssignments] = useState(null);
  const params = useParams();
  const navigate = useNavigate();
  const classId = params.clid;
  const [classroom, setClassroom] = useState(null);
  const { isLoading, setIsLoading } = useLoadingContext();

  document.title = `Assignments - ${classroom?.name} - SchoolMummy`;

  useEffect(() => {
    submitRequest({
      url: "/classroom/assignments",
      method: "GET",
      params: { classroom_id: classId },
      setIsLoading,
      onSuccess: (response) => {
        setClassroom(() => response.classroom);
        setAssignments(() => response.assignments);
      },
      onError: (err) => {
        toastMessage("error", err?.error || "Failed to load assignments");
      },
    });
  }, []);

  return (
    <section className="md:p-5 p-2">
      <div className="container pb-3">
        <span className="text-sm font-semibold">Assignments</span>
      </div>

      {classroom ? (
        <>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <div className="text-lg font-semibold">{classroom?.name}</div>
              {classroom?.campus && (
                <div className="text-xs text-gray-500">
                  {classroom?.campus.name} - {classroom?.school.name}
                </div>
              )}
            </div>

            <Button
              size="sm"
              pill
              color="teal"
              className="cursor-pointer"
              onClick={() =>
                navigate(`/e-classrooms/assignment/create/${classroom?.id}`)
              }
            >
              + Create Assignment
            </Button>
          </div>

          {assignments != null ? (
            assignments?.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {assignments.map((a) => (
                  <Card
                    key={a.id}
                    className="flex flex-col justify-between h-full cursor-pointer hover:shadow-lg transition"
                    onClick={() => navigate(`/e-classroom/assignment/${a.id}`)}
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
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm mt-3">No assignments yet.</p>
            )
          ) : (
            <CircularLoading />
          )}
        </>
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}
