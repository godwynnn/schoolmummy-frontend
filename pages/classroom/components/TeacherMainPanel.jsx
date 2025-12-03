// TeacherMainPanel.jsx
import { Dropdown, DropdownItem } from "flowbite-react";
import { Delete, Edit, File, FilePlus2, MoreVertical } from "lucide-react";
import { useModalContext } from "../../../contexts/ModalContext";
import updateParentMedia from "../utils/updateParentMedia";
import MainPanel from "./MainPanel"; // reuse student MainPanel for content rendering
import MediaForm from "./MediaForm";
import ModuleForm from "./ModuleForm";
import TopicForm from "./TopicForm";

/**
 * Props:
 * - lesson
 * - activeTab, activeTopic, activeModule
 * - onEditTopic(topic), onAddModule(topic), onEditModule(module), onManageFiles(topic)
 * - showLightbox(fileUrl)
 * - markCompleted, moduleProgress, isModuleDone, ENDPOINT
 */
export default function TeacherMainPanel({
  lesson,
  activeTab,
  activeTopic,
  activeModule,
  onEditTopic,
  onAddModule,
  onEditModule,
  onManageFiles,
  showLightbox,
  markCompleted,
  moduleProgress,
  classroom,
  setClassroom,
  isModuleDone,
  ENDPOINT,
}) {
  // For topic view -> show actions in a top bar
  const { setModalStatus } = useModalContext();

  if (activeTab === "topic" && activeTopic) {
    return (
      <div className="w-full">
        <div className="flex  items-center p-2 justify-between bg-gray-50 border-b border-gray-200 w-full">
          <div className="font-medium text-gray-600">{activeTopic?.title}</div>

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
                      <TopicForm
                      lesson={lesson}
                        classroom={classroom}
                        topic={activeTopic}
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
                        topic={activeTopic}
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
                            activeTopic.id,
                            res.data
                          )
                        }
                        model={"topics"}
                        object={activeTopic}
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
                    onAccept: submitDeleteClassroom,
                    isOpen: true,
                    title: "Are you sure you want to delete this classroom?",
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
        <div className="mt-4 p-2">
          <MainPanel
            lesson={lesson}
            activeTab={activeTab}
            activeTopic={activeTopic}
            activeModule={activeModule}
            markCompleted={markCompleted}
            moduleProgress={moduleProgress}
            isModuleDone={isModuleDone}
            ENDPOINT={ENDPOINT}
          />
        </div>
      </div>
    );
  }

  // For module view -> top bar with edit module
  if (activeTab === "module" && activeModule) {
    return (
      <div>
        <div className="flex  items-center p-2 justify-between bg-gray-50 border-b border-gray-200">
          <div className="font-medium text-gray-600">{activeModule?.title}</div>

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
                      <ModuleForm
                        classroom={classroom}
                        topic={activeTopic}
                        module={activeModule}
                        setClassroom={setClassroom}
                      />
                    ),
                    title: "Edit Module",
                  }))
                }
              >
                <FilePlus2 size={15} />
                <span>Edit</span>
              </DropdownItem>
              <DropdownItem
                className="flex items-center gap-2"
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <MediaForm
                        object={activeModule}
                        model={"module"}
                        setter={(res) =>
                          updateParentMedia(
                            setClassroom,
                            "module",
                            activeModule.id,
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
                <span>Manage files</span>
              </DropdownItem>
              <DropdownItem
                className="flex items-center gap-2 text-red-600"
                onClick={() =>
                  setConfirmStatus(() => ({
                    onAccept: submitDeleteClassroom,
                    isOpen: true,
                    title: "Are you sure you want to delete this classroom?",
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

        <div className="p-2">
          <MainPanel
            lesson={lesson}
            activeTab={activeTab}
            activeTopic={activeTopic}
            activeModule={activeModule}
            markCompleted={markCompleted}
            moduleProgress={moduleProgress}
            isModuleDone={isModuleDone}
            ENDPOINT={ENDPOINT}
          />
        </div>
      </div>
    );
  }

  // Default fallback (overview or nothing) — simply render MainPanel
  return (
            <div className="mt-4 p-2">

    <MainPanel
      lesson={lesson}
      activeTab={activeTab}
      activeTopic={activeTopic}
      activeModule={activeModule}
      markCompleted={markCompleted}
      moduleProgress={moduleProgress}
      isModuleDone={isModuleDone}
      ENDPOINT={ENDPOINT}
      classroom={classroom}
    />
    </div>
  );
}
