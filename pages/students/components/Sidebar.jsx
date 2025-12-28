// Sidebar.jsx
import {
  X
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";
import LessonsDropdown from "./LessonDropdown";
import TopicItem from "./TopicItem";

export default function Sidebar({
  lessons,
  lessonId,
  setLesson,
  topicProgress,
  lesson,
  topics,
  setLessonId,
  activeTab,
  setTopics,
  activeTopic,
  activeModule,
  collapsedTopics,
  collapsedGroups,
  mobileOpen,
  setMobileOpen,
  onSelectOverview,
  onToggleTopic,
  onToggleGroup,
  onSelectTopic,
  onSelectModule,
  groupModules,
  classroom,
  setClassroom,
}) {
  const { setModalStatus } = useModalContext();
  const { setConfirmStatus } = useConfirmContext();
  const { user } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isMember, setIsMember] = useState(false);

  const submitDeleteLesson = () => {
    submitRequest({
      url: "/classroom/lessons",
      method: "DELETE",
      data: { classroom_id: classroom.id, lesson_id: lesson.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setClassroom(response.classroom);
          toast.success("Lesson deleted");
        }
      },
      onError: (err) => {
        toast.error(err?.error || "An error occured. Try again later");
      },
    });
  };

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`fixed z-[999] inset-y-0 left-0 bg-white border-r border-gray-200 w-72 lg:w-60 overflow-y-auto transform transition-transform
        md:static md:translate-x-0 
        ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Inside mobile header */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 mt-20 top-0 bg-white z-50">
          <button
            className="cursor-pointer"
            onClick={() => setMobileOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-row w-full items-center justify-between p-2 gap-2 ">
          <LessonsDropdown
            lessons={lessons}
            classroom={classroom}
            setClassroom={setClassroom}
            setLesson={setLesson}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="p-2 flex flex-col gap-10 border-gray-200">
            {/* Overview */}
            <button
              onClick={onSelectOverview}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
                activeTab === "overview"
                  ? "bg-teal-100 text-teal-700"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Overview
            </button>
          </div>

          {/* Topics */}
          <div className="overflow-y-auto p-2  h-[calc(100vh-14.5rem)]">
            {topics.length ? (
              topics.map((topic) => (
                <TopicItem
                  lesson={lesson}
                  activeModule={activeModule}
                  classroom={classroom}
                  setClassroom={setClassroom}
                  onSelectModule={onSelectModule}
                  topic={topic}
                  groupModules={groupModules}
                  topicProgress={topicProgress}
                  onSelectTopic={onSelectTopic}
                  collapsedTopics={collapsedTopics}
                  onToggleTopic={onToggleTopic}
                  activeTopic={activeTopic}
                  onToggleGroup={onToggleGroup}
                  collapsedGroups={collapsedGroups}
                />
              ))
            ) : (
              <p className="text-xs text-gray-400 text-center italic">
                No topics in this lesson
              </p>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
