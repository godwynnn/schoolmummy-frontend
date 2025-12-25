import { Button, Card } from "flowbite-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";
import CreateAssignment from "./teacher/CreateAssignment";

export default function TeacherAssignmentsList({ classroom }) {
  const [assignments, setAssignments] = useState(null);
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate()

  useEffect(() => {
    submitRequest({
      url: "/classroom/assignments",
      method: "GET",
      params: { classroom_id: classroom?.id },
      setIsLoading,
      onSuccess: (response) => {
        setAssignments(() => response.assignments);
      },
      onError: (err) => {
        toast.error(err?.error || "Failed to load assignments");
      },
    });
  }, []);

  return (
    <section className="md:p-5 p-2">
      {/* <div className="container pb-3">
        <span className="text-sm font-semibold">Assignments</span>
      </div> */}

      {classroom ? (
        <>
          <div className="flex flex-col md:flex-row justify-end items-start md:items-center gap-4 mb-6">
            <Button
              size="sm"
              pill
              color="teal"
              className="cursor-pointer"
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: <CreateAssignment classroom={classroom} setAssignments= {setAssignments} />,
                  title: "Create Assignment",
                }))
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
                    onClick={() => navigate(`/teacher-workspace/classrooms/${classroom.id}/assignment/${a.id}`)}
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
