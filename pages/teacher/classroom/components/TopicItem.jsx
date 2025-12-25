import { Dropdown, DropdownItem } from "flowbite-react";
import {
  ChevronRight,
  Delete,
  Edit,
  File,
  FilePlus2,
  MoreVertical,
} from "lucide-react";
import toast from "react-hot-toast";
import { useConfirmContext } from "../../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { useUserContext } from "../../../../contexts/UserContext";
import { submitRequest } from "../../../../utils/submitRequest";
import MediaForm from "./MediaForm";
import ModuleForm from "./ModuleForm";
import TopicForm from "./TopicForm";

export default function TopicItem({
    lesson,
  classroom,
  setClassroom,
  topic,
  topicProgress,
  onSelectTopic,
  groupModules,
  collapsedTopics,
  onToggleTopic,
  activeTopic,
  onToggleGroup,
  collapsedGroups,
}) {
  const { setModalStatus } = useModalContext();
  const { setConfirmStatus } = useConfirmContext();
  const topicOpen = !collapsedTopics[topic.id]; // default collapsed
  const isTopicActive = activeTopic?.id === topic.id;
  const {setIsLoading} = useLoadingContext()
  const { user } = useUserContext();
  const groups = groupModules(topic.modules || []);
  const progress =
    classroom.user.id != user.id &&
    !classroom.admins.find((ad) => ad.id == user.id) &&
    topicProgress(topic);

  // label visibility classes for topic More button:
  // visible if topic active OR hovered (group-hover)
  const topicMoreClass = `${
    isTopicActive
      ? "opacity-100 pointer-events-auto"
      : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
  } transition-opacity`;

  const submitDeleteTopic = (topic_id) => {
    submitRequest({
      url: "/classroom/topics",
      method: "DELETE",
      data: { classroom_id: classroom.id, topic_id: topic_id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setClassroom(response.classroom);
          toast.success("Topic deleted");
        }
      },
      onError: (err) => {
        toast.error(err?.error || "An error occured. Try again later");
      },
    });
  };

  return (
    <div key={topic.id} className="">
      {/* Topic Header - use group so children can use group-hover */}
      <div
        className={`group flex flex-col px-3 py-2 rounded-md cursor-pointer ${
          isTopicActive
            ? "bg-teal-100 text-teal-700"
            : "hover:bg-gray-100 text-gray-700"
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
              <ChevronRight
                size={15}
                className={`transition-transform w-5 ${
                  topicOpen ? "rotate-90" : ""
                }`}
              />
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
                      <ModuleForm
                        classroom={classroom}
                        topic={topic}
                        setClassroom={setClassroom}
                      />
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
                          updateParentMedia(
                            setClassroom,
                            "topic",
                            topic.id,
                            res.data
                          )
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
                    onAccept: () => submitDeleteTopic(topic.id),
                    isOpen: true,
                    title: "Are you sure you want to delete this topic?",
                    message: (
                      <p>
                        This topic will be permanently deleted. This action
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

        {classroom.user.id != user.id && (
          <div>
            {progress > 0 && (
              <div className="flex items-center">
                <div className="w-full bg-gray-200 h-1 rounded-full mt-1">
                  <div
                    className="bg-teal-600 h-1 rounded-full"
                    style={{ width: `${progress}%` }}
                  ></div>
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
                <div className="text-xs font-semibold uppercase text-gray-700">
                  {ctype}
                </div>

                <ChevronRight
                  size={12}
                  className={`transition-transform w-5 ${
                    groupOpen ? "rotate-90" : ""
                  }`}
                />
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
                          activeModule?.id === mod.id
                            ? "bg-teal-100 text-teal-700"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <span>{mod.title}</span>

                        {/* MODULE MORE BUTTON - show on hover or when active */}
                        <Dropdown
                          label={
                            <span
                              className={`cursor-pointer border-0 hover:bg-gray-100 h-6 w-6 rounded-full p-0 flex items-center justify-center ${moduleMoreClass}`}
                            >
                              <MoreVertical
                                size={14}
                                className="text-gray-500"
                              />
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
                                  <ModuleForm
                                    classroom={classroom}
                                    topic={topic}
                                    setClassroom={setClassroom}
                                  />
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
                                      updateParentMedia(
                                        setClassroom,
                                        "module",
                                        mod.id,
                                        res.data
                                      )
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
                                message: (
                                  <p>
                                    This module will be permanently deleted.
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
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
}
