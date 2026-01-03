// StudentMainPanel.jsx
import { useOutletContext } from "react-router-dom";
import { useModalContext } from "../../../../../contexts/ModalContext";
import MainPanel from "./MainPanel"; // reuse student MainPanel for content rendering

/**
 * Props:
 * - lesson
 * - activeTab, activeTopic, activeModule
 * - onEditTopic(topic), onAddModule(topic), onEditModule(module), onManageFiles(topic)
 * - showLightbox(fileUrl)
 * - markCompleted, moduleProgress, isModuleDone, ENDPOINT
 */
export default function StudentMainPanel({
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
        {/* <div className="flex  items-center p-2 justify-between bg-gray-50 border-b border-gray-200">
          <div className="font-medium text-gray-600">{activeModule?.title}</div>
        </div> */}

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
