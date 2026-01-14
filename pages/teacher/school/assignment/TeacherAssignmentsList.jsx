import { Card } from "flowbite-react";
import { CirclePlus } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router-dom";
import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";
import AssignmentForm from "./components/AssignmentForm";

export default function TeacherAssignmentsList() {
  const { schoolProfile, classProfile } = useOutletContext();

  const [assignments, setAssignments] = useState(null);
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();

  useEffect(() => {
    submitRequest({
      url: "/teacher/assignments",
      method: "GET",
      params: {
        school: schoolProfile.school?.id,
        school_class: classProfile.school_class.id,
      },
      setIsLoading,
      onSuccess: (response) => {
        setAssignments(() => response.data);
      },
      onError: (err) => {
        toast.error(err?.error || "Failed to load assignments");
      },
    });
  }, []);

  return (
    <section className="">
      <div>
        <p className="font-semibold text-xl ">Assignments</p>
      </div>

      <>
        <div className="flex flex-col md:flex-row justify-end items-start md:items-center gap-4 mb-6">
          <Button
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: (
                  <AssignmentForm
                    classProfile={classProfile}
                    setAssignments={setAssignments}
                  />
                ),
                title: "Create Assignment",
              }))
            }
            Icon={CirclePlus}
            text={"Create"}
          />
        </div>

        {assignments != null ? (
          assignments?.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {assignments.map((a) => (
                <Card
                  key={a.id}
                  className="flex flex-col justify-between h-full cursor-pointer hover:shadow-lg transition"
                  onClick={() =>
                    navigate(
                      `/teacher-workspace/schools/${schoolProfile.school.id}/class/${classProfile.id}/manage/assignments/${a.id}`
                    )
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
    </section>
  );
}
