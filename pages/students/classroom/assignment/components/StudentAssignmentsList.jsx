import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router-dom";
import CircularLoading from "../../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../../contexts/ModalContext";
import { submitRequest } from "../../../../../utils/submitRequest";
import AssignmentCard from "./AssignmentCard";

export default function StudentAssignmentsList({ classroom }) {
  const [assignments, setAssignments] = useState(null);
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();
  const {schoolProfile}=useOutletContext()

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
