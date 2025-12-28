// StudentLesson.jsx
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AttachmentLightbox from "../../../../components/AttachmentLightbox";
import CircularLoading from "../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { ENDPOINT } from "../../../../utils/env";
import groupModules from "../../../../utils/groupModules";
import { submitRequest } from "../../../../utils/submitRequest";
import Sidebar from "../../components/Sidebar"; // same Sidebar used by StudentLesson
import StudentMainPanel from "./components/StudentMainPanel"; // below

export default function StudentLesson({
  schoolProfile,
  setLessons,
  setStudentClassProfile,
  studentClassProfile,
  classProfile,
  setSchoolProfile,
  lesson,
  lessons,
  setLesson,
  setLessonId,
  mobileOpen,
  setMobileOpen,
}) {
  const { id: classroomId } = classProfile.school_class.id;
  const { setModalStatus } = useModalContext();
  // const [lesson, setLesson] = useState();
  const [topics, setTopics] = useState([]);

  // useEffect(() => {
  //   if (classProfile.school_class)
  //     setLesson(
  //       classProfile.school_class.lessons.find((l) => l.id == lessonId) ||
  //         classProfile.school_class.lessons?.[0]
  //     );
  // }, [classProfile.school_class, lessonId]);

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
  const markCompleted = (moduleId) => {
    submitRequest({
      url: "/student/school/mark-module-completed",
      method: "POST",
      data: {
        school_class_id: classProfile.school_class.id,
        school_id: classProfile.school.id,
        module_id: moduleId,
      },
      setIsLoading,
      onSuccess: (res) => {
        toast.success("Module completed");
        setStudentClassProfile(res.profile);
      },
      onError: () => {},
    });
  };

  const isModuleDone = (moduleId) =>
    studentClassProfile?.modules_completed?.some((m) => m.id === moduleId);

  const moduleProgress = () => {
    if (!studentClassProfile || !topics.length) return 0;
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
            schoolProfile={schoolProfile}
            setSchoolProfile={setSchoolProfile}
            topics={topics}
            setTopics={setTopics}
            activeTab={activeTab}
            activeTopic={activeTopic}
            activeModule={activeModule}
            collapsedTopics={collapsedTopics}
            collapsedGroups={collapsedGroups}
            mobileOpen={mobileOpen}
            classProfile={classProfile}
            setMobileOpen={setMobileOpen}
            onSelectOverview={selectOverview}
            onToggleTopic={toggleTopicCollapse}
            onToggleGroup={toggleGroupCollapse}
            onSelectTopic={selectTopic}
            onSelectModule={selectModule}
            groupModules={groupModules}
          />

          <main className="flex-1 overflow-y-auto h-screen pb-72 w-full">
            <StudentMainPanel
              schoolProfile={schoolProfile}
              classProfile={classProfile}
              setSchoolProfile={setSchoolProfile}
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
