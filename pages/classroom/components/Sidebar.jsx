// Sidebar.jsx
import { Dropdown, DropdownItem } from "flowbite-react";
import {
  ChevronRight,
  Delete,
  Edit,
  File,
  FilePlus2,
  ListPlus,
  MoreVertical,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";
import updateParentMedia from "../utils/updateParentMedia";
import LessonForm from "./LessonForm";
import MediaForm from "./MediaForm";
import ModuleForm from "./ModuleForm";
import TopicForm from "./TopicForm";

export default function Sidebar({
  lessonId,
  topicProgress,
  topics,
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
  const { user } = useUserContext();
  const [lesson, setLesson] = useState();

  useEffect(() => {
    if (classroom) setLesson(classroom.lessons.find((l) => l.id == lessonId));
  }, [classroom, lessonId]);

  const submitDeleteTopic = () => {
    submitRequest({
      url: "/classroom/topics",
      method: "DELETE",
      data: { classroom_id: classroom.id, lesson_id: lesson.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setClassroom((prev) => ({
            ...prev,
            lessons: prev.lessons.filter((ls) => ls.id !== lesson.id),
          }));
          toast.success("Lesson deleted");
        }
      },
      onError: (err) => {
        toast.error(err?.error || "An error occured. Try again later");
      },
    });
  };

  const submitDeleteLesson = () => {
    submitRequest({
      url: "/classroom/lessons",
      method: "DELETE",
      data: { classroom_id: classroom.id, lesson_id: lesson.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setClassroom((prev) => ({
            ...prev,
            lessons: prev.lessons.filter((ls) => ls.id !== lesson.id),
          }));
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
        className={`fixed z-[999] inset-y-0 left-0 bg-white border-r border-gray-200 w-72 overflow-y-auto transform transition-transform
        lg:static lg:translate-x-0 
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Inside mobile header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 mt-20 top-0 bg-white z-50">
          <button className="cursor-pointer" onClick={() => setMobileOpen(false)}>
            <X size={18} />
          </button>
        </div>

        {/* Lesson header */}
        <div className="flex flex-row items-start justify-between p-2 ">
          <div className="font-medium text-gray-600 text-sm pt-2">{lesson?.title}</div>

          <div className="flex items-center gap-2">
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
                      <LessonForm lesson={lesson} classroom={classroom} setClassroom={setClassroom} />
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
                        classroom={classroom}
                        topic={activeTopic}
                        setClassroom={setClassroom}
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
                        setter={(res) =>
                          updateParentMedia(setClassroom, "lessons", lesson.id, res.data)
                        }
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
                    title: "Are you sure you want to delete this classroom?",
                    message: (
                      <p>
                        This lesson will be permanently deleted. This action cannot be undone.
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
                activeTab === "overview" ? "bg-teal-100 text-teal-700" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Overview
            </button>
          </div>

          {/* Topics */}
          <div className="h-screen pb-72 overflow-y-auto p-2">
            {topics.length ? (
              topics.map((topic) => {
                const topicOpen = !collapsedTopics[topic.id]; // default collapsed
                const isTopicActive = activeTopic?.id === topic.id;

                const groups = groupModules(topic.modules || []);
                const progress = classroom.user.id != user.id && topicProgress(topic);

                // label visibility classes for topic More button:
                // visible if topic active OR hovered (group-hover)
                const topicMoreClass = `${
                  isTopicActive ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                } transition-opacity`;

                return (
                  <div key={topic.id} className="">
                    {/* Topic Header - use group so children can use group-hover */}
                    <div
                      className={`group flex flex-col px-3 py-2 rounded-md cursor-pointer ${
                        isTopicActive ? "bg-teal-100 text-teal-700" : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <div className="flex flex-row items-center justify-between ">
                        <p
                          className="text-sm font-medium truncate flex-1"
                          onClick={() => {
                            onSelectTopic(topic);
                            onToggleTopic(topic.id);
                          }}
                        >
                          {topic.title}
                        </p>

                        <div className="flex flex-row items-center w-12">
                          <div>
                            <ChevronRight size={15} className={`transition-transform w-5 ${topicOpen ? "rotate-90" : ""}`} />
                          </div>

                          {/* Topic dropdown — only visible on hover (group-hover) OR if topic active */}
                          <Dropdown
                            label={
                              <span
                                className={`cursor-pointer border-0 hover:bg-gray-100 hover:text-black h-8 w-8 rounded-full p-0 flex items-center justify-center ${topicMoreClass}`}
                              >
                                <MoreVertical size={15} className="text-gray-500" />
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
                                    <TopicForm
                                      lesson={lesson}
                                      classroom={classroom}
                                      topic={topic}
                                      setClassroom={setClassroom}
                                    />
                                  ),
                                  title: "Edit Topic",
                                }))
                              }
                            >
                              <Edit size={15} />
                              <span>Edit</span>
                            </DropdownItem>

                            <DropdownItem
                              className="flex items-center gap-2"
                              onClick={() =>
                                setModalStatus(() => ({
                                  isOpen: true,
                                  content: (
                                    <ModuleForm classroom={classroom} topic={topic} setClassroom={setClassroom} />
                                  ),
                                  title: "Add Module",
                                }))
                              }
                            >
                              <FilePlus2 size={15} />
                              <span>Add module</span>
                            </DropdownItem>

                            <DropdownItem
                              className="flex items-center gap-2"
                              onClick={() =>
                                setModalStatus(() => ({
                                  isOpen: true,
                                  content: (
                                    <MediaForm
                                      setter={(res) =>
                                        updateParentMedia(setClassroom, "topic", topic.id, res.data)
                                      }
                                      model={"topics"}
                                      object={topic}
                                    />
                                  ),
                                  title: "Manage Files",
                                }))
                              }
                            >
                              <File size={15} />
                              <span>Manage files</span>
                            </DropdownItem>

                            <DropdownItem
                              className="flex items-center gap-2 text-red-600"
                              onClick={() =>
                                setConfirmStatus(() => ({
                                  onAccept: submitDeleteTopic,
                                  isOpen: true,
                                  title: "Are you sure you want to delete this classroom?",
                                  message: (
                                    <p>This topic will be permanently deleted. This action cannot be undone.</p>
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

                      {classroom.user.id != user.id && (
                        <div>
                          {progress > 0 && (
                            <div className="flex items-center">
                              <div className="w-full bg-gray-200 h-1 rounded-full mt-1">
                                <div className="bg-teal-600 h-1 rounded-full" style={{ width: `${progress}%` }}></div>
                              </div>
                              <span className="text-[6px] font-medium w-5 h-5 -ml-1 flex items-center justify-center rounded-full bg-teal-600 text-white">
                                {progress}%
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Topic Groups */}
                    {topicOpen &&
                      Object.entries(groups).map(([ctype, modules]) => {
                        const groupKey = `${topic.id}__${ctype}`;
                        const groupOpen = !collapsedGroups[groupKey];

                        return (
                          <div key={ctype} className="ml-4 mt-1">
                            {/* Group header */}
                            <div
                              onClick={() => onToggleGroup(topic.id, ctype)}
                              className="flex items-center justify-between px-2 py-1 rounded-md hover:bg-gray-100 cursor-pointer"
                            >
                              <div className="text-xs font-semibold uppercase text-gray-700">{ctype}</div>

                              <ChevronRight size={12} className={`transition-transform w-5 ${groupOpen ? "rotate-90" : ""}`} />
                            </div>

                            {/* Modules */}
                            {groupOpen && (
                              <div className="mt-1 ml-2 space-y-1">
                                {modules.map((mod) => {
                                  // label visibility classes for module More button:
                                  // visible if module active OR hovered (group-hover)
                                  const moduleMoreClass = `${
                                    activeModule?.id === mod.id
                                      ? "opacity-100 pointer-events-auto"
                                      : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                                  } transition-opacity`;

                                  return (
                                    <div
                                      key={mod.id}
                                      onClick={() => onSelectModule(topic, mod)}
                                      className={`group px-2 py-1 rounded-md text-sm cursor-pointer flex items-center justify-between ${
                                        activeModule?.id === mod.id ? "bg-teal-100 text-teal-700" : "text-gray-700 hover:bg-gray-100"
                                      }`}
                                    >
                                      <span>{mod.title}</span>

                                      {/* MODULE MORE BUTTON - show on hover or when active */}
                                      <Dropdown
                                        label={
                                          <span
                                            className={`cursor-pointer border-0 hover:bg-gray-100 h-6 w-6 rounded-full p-0 flex items-center justify-center ${moduleMoreClass}`}
                                          >
                                            <MoreVertical size={14} className="text-gray-500" />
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
                                                <ModuleForm classroom={classroom} topic={topic} setClassroom={setClassroom} />
                                              ),
                                              title: "Edit Module",
                                            }))
                                          }
                                        >
                                          <Edit size={15} />
                                          <span>Edit</span>
                                        </DropdownItem>

                                        <DropdownItem
                                          className="flex items-center gap-2"
                                          onClick={() =>
                                            setModalStatus(() => ({
                                              isOpen: true,
                                              content: (
                                                <MediaForm
                                                  object={mod}
                                                  model={"modules"}
                                                  setter={(res) =>
                                                    updateParentMedia(setClassroom, "module", mod.id, res.data)
                                                  }
                                                />
                                              ),
                                              title: "Manage Files",
                                            }))
                                          }
                                        >
                                          <File size={15} />
                                          <span>Manage Files</span>
                                        </DropdownItem>

                                        <DropdownItem
                                          className="flex items-center gap-2 text-red-600"
                                          onClick={() =>
                                            setConfirmStatus(() => ({
                                              onAccept: () => {
                                                /* implement module delete if needed */
                                              },
                                              isOpen: true,
                                              title: "Delete module?",
                                              message: <p>This module will be permanently deleted.</p>,
                                              status: "danger",
                                            }))
                                          }
                                        >
                                          <Delete size={15} />
                                          <span>Delete</span>
                                        </DropdownItem>
                                      </Dropdown>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                  </div>
                );
              })
            ) : (
              <p className="text-xs text-gray-400 text-center italic">No topics in this lesson</p>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
