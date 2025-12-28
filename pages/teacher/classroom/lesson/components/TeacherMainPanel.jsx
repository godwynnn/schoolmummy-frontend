// TeacherMainPanel.jsx
import { Dropdown, DropdownItem } from "flowbite-react";
import { Delete, File, FilePlus2, MoreVertical } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { useModalContext } from "../../../../../contexts/ModalContext";
import MainPanel from "../../../components/MainPanel"; // reuse student MainPanel for content rendering
import MediaForm from "../../../components/MediaForm";
import ModuleForm from "../../../components/ModuleForm";

/**
 * Props:
 * - lesson
 * - activeTab, activeTopic, activeModule
 * - onEditTopic(topic), onAddModule(topic), onEditModule(module), onManageFiles(topic)
 * - showLightbox(fileUrl)
 * - markCompleted, moduleProgress, isModuleDone, ENDPOINT
 */
export default function TeacherMainPanel({
  lessonId,
  activeTab,
  activeTopic,
  lesson,
  setLesson,
  activeModule,
  onEditTopic,
  onAddModule,
  onEditModule,
  onManageFiles,
  showLightbox,
  markCompleted,
  moduleProgress,
  isModuleDone,
  ENDPOINT,
}) {
  // For topic view -> show actions in a top bar
  const { setModalStatus } = useModalContext();
  const { schoolProfile, classProfile, setSchoolProfile } = useOutletContext();

  // useEffect(() => {
  //   if (classProfile.school_class) setLesson(classProfile.school_class?.lessons.find((l) => l.id == lessonId));
  // }, [classProfile.school_class, lessonId]);

  if (activeTab === "topic" && activeTopic) {
    return (
      <div className="w-full">
        <div className="mt-4 p-2">
          <MainPanel
            lessonId={lessonId}
            lesson={lesson}
            setLesson={setLesson}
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
                        schoolProfile={schoolProfile}
                        topic={activeTopic}
                        module={activeModule}
                        setSchoolProfile={setSchoolProfile}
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
                        setter={(res) => res.data}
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
                    title:
                      "Are you sure you want to delete this schoolProfile?",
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
            lessonId={lessonId}
            lesson={lesson}
            setLesson={setLesson}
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
        setLesson={setLesson}
        lessonId={lessonId}
        activeTab={activeTab}
        activeTopic={activeTopic}
        activeModule={activeModule}
        markCompleted={markCompleted}
        moduleProgress={moduleProgress}
        isModuleDone={isModuleDone}
        ENDPOINT={ENDPOINT}
        schoolProfile={schoolProfile}
      />
    </div>
  );
}
