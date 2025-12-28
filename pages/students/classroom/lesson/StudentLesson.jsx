// TeacherLesson.jsx
import { useEffect, useState } from "react";
import { ENDPOINT } from "../../../../utils/env";
import { submitRequest } from "../../../../utils/submitRequest";

import AttachmentLightbox from "../../../../components/AttachmentLightbox";
import CircularLoading from "../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import groupModules from "../../../../utils/groupModules";
import Sidebar from "../../components/Sidebar"; // same Sidebar used by StudentLesson
import StudentMainPanel from "../../school/lesson/components/StudentMainPanel";


export default function StudentLesson({
  setLessons,
  setClassroomProfile,
  classroomProfile,
  setSchoolProfile,
  lesson,
  lessons,
  setLesson,
  setLessonId,
  mobileOpen,
  setMobileOpen,
    classroom,
  setClassroom,
}) {
  const { setModalStatus } = useModalContext();
  // const [lesson, setLesson] = useState();
  const [topics, setTopics] = useState([]);

  // navigation state (same shape as StudentLesson)
  const [activeTab, setActiveTab] = useState("overview"); // overview | topic | module
  const [activeTopic, setActiveTopic] = useState(null);
  const [activeModule, setActiveModule] = useState(null);

  // collapse state (init collapsed)
  const [collapsedTopics, setCollapsedTopics] = useState(() =>
    Object.fromEntries((lesson?.topics || []).map((t) => [t.id, true]))
  );
  const [collapsedGroups, setCollapsedGroups] = useState({});

  // mobile sidebar

  // lightbox
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");

  // loading
  const { setIsLoading } = useLoadingContext();

  // initial load: keep topics in sync with incoming lesson
  useEffect(() => {
    setTopics(lesson?.topics || []);
    // reset collapse map when topics change (keep them collapsed by default)
    setCollapsedTopics(
      Object.fromEntries((lesson?.topics || []).map((t) => [t.id, true]))
    );
    setCollapsedGroups({});
    setActiveTab("overview");
    setActiveTopic(null);
    setActiveModule(null);
  }, [lesson]);

  /* Completion helpers - reuse existing endpoint */

  /* Completion helpers - reuse existing endpoint */
  const markCompleted = (moduleId) => {
    submitRequest({
      url: "/classroom/mark-module-completed",
      method: "POST",
      data: { classroom_id: classroom.id, module_id: moduleId },
      setIsLoading,
      onSuccess: (res) => setClassroomProfile(res.profile),
      onError: () => {},
    });
  };

  const isModuleDone = (moduleId) =>
    classroomProfile?.modules_completed?.some((m) => m.id === moduleId);

  const moduleProgress = () => {
    if (!classroomProfile || !topics.length) return 0;
    const allModules = topics.flatMap((t) => t.modules || []);
    if (!allModules.length) return 0;
    const completed = allModules.filter((m) => isModuleDone(m.id)).length;
    return Math.round((completed / allModules.length) * 100);
  };

  // Sidebar handlers - same shape as StudentLesson
  function toggleTopicCollapse(topicId) {
    setCollapsedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  }

  function toggleGroupCollapse(topicId, contentType) {
    const key = `${topicId}__${contentType}`;
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function selectOverview() {
    setActiveTab("overview");
    setActiveTopic(null);
    setActiveModule(null);
    setMobileOpen(false);
  }

  function selectTopic(topic) {
    setActiveTab("topic");
    setActiveTopic(topic);
    setActiveModule(null);
    setMobileOpen(false);
  }

  function selectModule(topic, module) {
    setActiveTab("module");
    setActiveTopic(topic);
    setActiveModule(module);
    setMobileOpen(false);
  }

  // Lightbox helper
  const showLightbox = (fileUrl) => {
    setLightboxImage(fileUrl);
    setLightboxOpen(true);
  };
  return (
    <div className="flex min-h-screen">
      {lesson != null ? (
        <>
          <Sidebar
            setLessonId={setLessonId}
            lesson={lesson}
            lessons={lessons}
            setLesson={setLesson}
            setLessons={setLessons}
            topics={topics}
            setTopics={setTopics}
            activeTab={activeTab}
            activeTopic={activeTopic}
            activeModule={activeModule}
            collapsedTopics={collapsedTopics}
            collapsedGroups={collapsedGroups}
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
            onSelectOverview={selectOverview}
            onToggleTopic={toggleTopicCollapse}
            onToggleGroup={toggleGroupCollapse}
            onSelectTopic={selectTopic}
            onSelectModule={selectModule}
            groupModules={groupModules}
          />

          <main className="flex-1 overflow-y-auto h-[calc(100vh-7.5rem)] w-full">
            <StudentMainPanel

              lesson={lesson}
              setlesson={setLesson}
              activeTab={activeTab}
              activeTopic={activeTopic}
              activeModule={activeModule}
              showLightbox={showLightbox}
              markCompleted={markCompleted}
              moduleProgress={moduleProgress}
              isModuleDone={isModuleDone}
              ENDPOINT={ENDPOINT}
            />
          </main>
        </>
      ) : (
        <CircularLoading />
      )}

      {lightboxOpen && (
        <AttachmentLightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          src={lightboxImage}
        />
      )}
    </div>
  );
}
