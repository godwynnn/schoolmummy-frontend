import { Card } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../../../../components/Button";
import CircularLoading from "../../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../../contexts/ModalContext";
import CreateTopic from "../../CreateTopic";

export default function TeacherTopicsList({ classroom, setClassroom }) {
  const [topics, setTopics] = useState(classroom.lesson.topics);
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();

  return (
    <section className="md:p-5 p-2">
      {/* <div className="container pb-3">
        <span className="text-sm font-semibold">Topics</span>
      </div> */}

      {classroom ? (
        <>
          <div className="flex flex-col md:flex-row justify-end items-start md:items-center gap-4 mb-6">
            <Button
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <CreateTopic
                      classroom={classroom}
                      setClassroom={setClassroom}
                      setTopics={setTopics}
                    />
                  ),
                  title: "Create Topic",
                }))
              }
              text={"+ Create Topic"}
            />
          </div>

          {topics != null ? (
            topics?.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {topics.map((t) => (
                  <Card
                    key={t.id}
                    className="flex flex-col justify-between h-full cursor-pointer hover:shadow-lg transition"
                    onClick={() =>
                      navigate(
                        `/teacher-workspace/classrooms/${classroom.id}/topic/${t.id}`
                      )
                    }
                  >
                    <div>
                      <h3 className="font-medium">{t.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Modules: {t.modules.length}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm mt-3">No topics yet.</p>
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
