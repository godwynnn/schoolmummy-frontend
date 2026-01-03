import { PlusCircleIcon } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import UpgradeWrapper from "../../../components/UpgradeWrapper";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { usePlanContext } from "../../../contexts/PlanContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";
import ClassroomCard from "./components/ClassRoomCard";
import CreateClassroom from "./CreateClassroom";

function Classrooms() {
  const [classrooms, setClassrooms] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const { plan } = usePlanContext();
  const { user } = useUserContext();
  const { setModalStatus } = useModalContext();

  document.title = "Classrooms - SchoolMummy";
  // Fetch classrooms
  useEffect(() => {
    submitRequest({
      url: "/classroom/classrooms",
      method: "GET",
      setIsLoading,
      onSuccess: (response) => {
        setClassrooms(() => response.classrooms);
      },
      onError: (err) => {
        toast.error(err?.error || "Failed to load classrooms");
      },
    });
  }, []);

  return (
    <section className="p-2">
      <div className="container pb-3 ">
        <span className="text-gray-600 font-semibold">Classrooms</span>
      </div>

      <div className="mt-10">
        <div className="w-full">
          {classrooms != null ? (
            classrooms.filter((clr) => clr.user.id == user.id)?.length > 0 ? (
              <div>
                <UpgradeWrapper
                  defaultPlan={plan}
                  used={
                    classrooms.filter(
                      (classroom) => classroom.user.id == user.id
                    )?.length
                  }
                  text={"Upgrade now to add more classrooms"}
                  limits={[
                    { plan: "free", limit: 1 },
                    { plan: "basic", limit: 10 },
                    { plan: "standard", limit: -1 },
                  ]}
                  element={
                    <div className="flex flex-row justify-end">
                      <Button
                        text={"Create classroom"}
                        onClick={() =>
                          setModalStatus(() => ({
                            isOpen: true,
                            content: <CreateClassroom />,
                            title: `Create Classroom`,
                          }))
                        }
                      />
                    </div>
                  }
                />
                <div className="grid md:grid-cols-3 gap-2 mt-5">
                  <>
                    <>
                      {classrooms
                        .filter((clr) => clr.user.id == user.id)
                        ?.map((classroom, index) => (
                          <ClassroomCard
                            classroom={classroom}
                            key={classroom.id}
                          />
                        ))}
                    </>
                  </>
                </div>
              </div>
            ) : (
              <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
                <p className="text-sm">
                  Hi <b>{user.first_name}</b>, you have not added any classroom
                  yet. Click on the button below to add.
                </p>

                <p className="mt-10">
                  <Button
                    Icon={PlusCircleIcon}
                    text={"Create classroom"}
                    onClick={() =>
                      setModalStatus(() => ({
                        isOpen: true,
                        content: <CreateClassroom />,
                        title: `Create Classroom`,
                      }))
                    }
                  />
                </p>
              </div>
            )
          ) : (
            <CircularLoading />
          )}
        </div>
      </div>
    </section>
  );
}

export default Classrooms;
