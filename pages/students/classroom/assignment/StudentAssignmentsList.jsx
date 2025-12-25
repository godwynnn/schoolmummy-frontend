import { Card } from "flowbite-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../../../../components/CircularLoading";
import CustomBadge from "../../../../components/CustomBadge";
import { GET } from "../../../../utils/request";
import toastMessage from "../../../../utils/toast";
import { useOutletContext } from "react-router-dom";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";

export default function StudentAssignmentsList({ classroom }) {
  const [assignments, setAssignments] = useState(null);
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();
  const {schoolProfile}=useOutletContext()
  console.log(schoolProfile)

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
                      <p><span>Grade:</span> {a.submissions.find((sub) => sub.is_graded).score} </p>
                      <p className="mt-1">
                        {a.submissions.find((sub) => sub.is_graded) ? (
                          <CustomBadge text={"Graded"} status={"success"} />
                        ) : (
                          <CustomBadge text={"Not grade"} status="danger" />
                        )}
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
