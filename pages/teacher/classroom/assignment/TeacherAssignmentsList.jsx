import { PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";
import AssignmentCard from "./components/AssignmentCard";
import CreateAssignment from "./CreateAssignment";

export default function TeacherAssignmentsList({ classroom }) {
  const [assignments, setAssignments] = useState(null);
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();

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
    <section className="">
      {classroom ? (
        <>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <p className="font-semibold text-xl ">Assignments</p>
            </div>
            <Button
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <CreateAssignment
                      classroom={classroom}
                      setAssignments={setAssignments}
                    />
                  ),
                  title: "Create Assignment",
                }))
              }
              Icon={PlusCircle}
              text={"Create"}
            />
          </div>

          {assignments != null ? (
            assignments?.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {assignments.map((a) => (
                  <AssignmentCard assignment={a} />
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
