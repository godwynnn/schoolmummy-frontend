// Sidebar.jsx
import { Dropdown, DropdownItem } from "flowbite-react";
import {
  Delete,
  Edit,
  FilePlus2,
  ListPlus,
  MoreVertical,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import MediaForm from "../../../components/MediaForm";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";
import LessonsDropdown from "./LessonDropdown";
import LessonForm from "./LessonForm";
import TopicForm from "./TopicForm";
import TopicItem from "./TopicItem";

export default function Sidebar({
  setLessons,
  topicProgress,
  topics,
  setLessonId,
  activeTab,
  lesson,
  lessons,
  setLesson,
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
  schoolProfile,
  classProfile,
  setSchoolProfile,
}) {
  const { setModalStatus } = useModalContext();
  const { setConfirmStatus } = useConfirmContext();
  const { user } = useUserContext();
  const { setIsLoading } = useLoadingContext();

  const submitDeleteLesson = () => {
    submitRequest({
      url: "/teacher/school/lessons",
      method: "DELETE",
      data: {
        school_class_id: classProfile.school_class.id,
        school_id: classProfile.school.id,
        lesson_id: lesson.id,
      },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setLessons((prev) => prev.filter((ls) => ls.id != lesson.id));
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
            classProfile={classProfile}
            schoolProfile={schoolProfile}
            setSchoolProfile={setSchoolProfile}
            setLessonId={setLessonId}
            setLessons={setLessons}
            lessons={lessons}
          />

          <div className="w-10">
            <Dropdown
              label={
                <span className="cursor-pointer border-0 hover:bg-gray-100 hover:text-black h-8 w-8 rounded-full p-0 flex items-center justify-center">
                  <MoreVertical size={20} className="text-gray-500" />
                </span>
              }
              arrowIcon={false}
              inline
            >
              <DropdownItem
                className="flex items-center gap-2"
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <LessonForm
                        classProfile={classProfile}
                        lesson={lesson}
                        setLessons={setLessons}
                        setLesson={setLesson}
                        schoolProfile={schoolProfile}
                      />
                    ),
                    title: "Edit Lesson",
                  }))
                }
              >
                <Edit size={15} />
                <span>Edit Lesson</span>
              </DropdownItem>

              <DropdownItem
                className="flex items-center gap-2"
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <TopicForm
                        lesson={lesson}
                        classProfile={classProfile}
                        schoolProfile={schoolProfile}
                        setLesson={setLesson}
                      />
                    ),
                    title: "Add Topic",
                  }))
                }
              >
                <ListPlus size={15} />
                <span>Add Topic</span>
              </DropdownItem>

              <DropdownItem
                className="flex items-center gap-2"
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <MediaForm
                        object={lesson}
                        model={"lesson"}
                        setter={(res) => res.data}
                      />
                    ),
                    title: "Manage Files",
                  }))
                }
              >
                <FilePlus2 size={15} />
                <span>Manage files</span>
              </DropdownItem>

              <DropdownItem
                className="flex items-center gap-2 text-red-600"
                onClick={() =>
                  setConfirmStatus(() => ({
                    onAccept: submitDeleteLesson,
                    isOpen: true,
                    title: "Are you sure you want to delete this lesson?",
                    message: (
                      <p>
                        This lesson will be permanently deleted. This action
                        cannot be undone.
                      </p>
                    ),
                    status: "danger",
                  }))
                }
              >
                <Delete size={15} />
                <span>Delete</span>
              </DropdownItem>
            </Dropdown>
          </div>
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
                  setLesson={setLesson}
                  setLessons = {setLessons}
                  schoolProfile={schoolProfile}
                  setSchoolProfile={setSchoolProfile}
                  classProfile={classProfile}
                  activeModule={activeModule}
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
