// TeacherLesson.jsx
import { useEffect, useState } from "react";
import { ENDPOINT } from "../../../../../utils/env";
import { submitRequest } from "../../../../../utils/submitRequest";

import AttachmentLightbox from "../../../../../components/AttachmentLightbox";
import CircularLoading from "../../../../../components/CircularLoading";
import { useModalContext } from "../../../../../contexts/ModalContext";
import groupModules from "../../../../../utils/groupModules";
import MainPanel from "../../../../teacher/classroom/components/MainPanel"; // below
import MediaForm from "../../../../teacher/classroom/components/MediaForm";
import ModuleForm from "../../../../teacher/classroom/components/ModuleForm";
import Sidebar from "../../../../teacher/classroom/components/Sidebar"; // same Sidebar used by StudentLesson
import TopicForm from "../../../../teacher/classroom/components/TopicForm";

export default function StudentLesson({
  classroom,
  setClassroom,
  lessonId,
  setLessonId,
  mobileOpen,
  setMobileOpen,
}) {
  const { id: classroomId } = classroom;
  const { setModalStatus } = useModalContext();

  const [profile, setProfile] = useState(null);
  const [lesson, setLesson] = useState();
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    if (classroom) setLesson(classroom.lessons.find((l) => l.id == lessonId) || classroom.lessons?.[0]);
  }, [classroom, lessonId]);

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
  const [isLoading, setIsLoading] = useState(false);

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
    fetchProfile();
  }, [lesson]);

  const fetchProfile = () => {
    submitRequest({
      url: "/classroom/profile",
      method: "GET",
      params: { classroom_id: classroomId },
      setIsLoading,
      onSuccess: (res) => setProfile(res.profile),
      onError: () => {},
    });
  };

  /* Completion helpers - reuse existing endpoint */
  const markCompleted = (moduleId) => {
    submitRequest({
      url: "/classroom/mark-module-completed",
      method: "POST",
      data: { classroom_id: classroomId, module_id: moduleId },
      setIsLoading,
      onSuccess: (res) => setProfile(res.profile),
      onError: () => {},
    });
  };

  const isModuleDone = (moduleId) =>
    profile?.completed_modules?.some((m) => m.id === moduleId);

  const moduleProgress = () => {
    if (!profile || !topics.length) return 0;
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

  const openEditTopicModal = (topic) => {
    setModalStatus({
      isOpen: true,
      title: "Edit Topic",
      content: (
        <TopicForm
          lesson={lesson}
          classroom={classroom}
          topic={topic}
          setClassroom={setClassroom}
        />
      ),
    });
  };

  const openAddModuleModal = (topic) => {
    setModalStatus({
      isOpen: true,
      title: "Add Module",
      content: (
        <ModuleForm
          classroom={classroom}
          topic={topic}
          setClassroom={setClassroom}
        />
      ),
    });
  };

  const openEditModuleModal = (module) => {
    setModalStatus({
      isOpen: true,
      title: "Edit Module",
      content: (
        <ModuleForm
          classroom={classroom}
          module={module}
          setClassroom={setClassroom}
        />
      ),
    });
  };

  const openTopicMediaModal = (topic) => {
    setModalStatus({
      isOpen: true,
      title: "Manage Files",
      content: (
        <MediaForm
          setter={() =>
            setClassroom((prev) => ({
              ...prev,
              lesson: {
                ...prev.lesson,
                topics: prev.lesson.topics.map((t) =>
                  t.id === topic.id
                    ? {
                        ...t,
                        media: [...(t.media || []), ...(res.data || [])], // spread old + new
                      }
                    : t
                ),
              },
            }))
          }
          model={"topics"}
          object={topic}
        />
      ),
    });
  };

  // Lightbox helper
  const showLightbox = (fileUrl) => {
    setLightboxImage(fileUrl);
    setLightboxOpen(true);
  };
console.log(lesson)
  return (
    <div className="flex min-h-screen">
      {
        lesson != null ?
        <>
      <Sidebar
      setLessonId={setLessonId}
        lessonId={lessonId}
        classroom={classroom}
        setClassroom={setClassroom}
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

      <main className="flex-1 overflow-y-auto h-screen pb-72 w-full">
        <MainPanel
          classroom={classroom}
          setClassroom={setClassroom}
          lessonId={lessonId}
          activeTab={activeTab}
          activeTopic={activeTopic}
          activeModule={activeModule}
          onEditTopic={openEditTopicModal}
          onAddModule={openAddModuleModal}
          onEditModule={openEditModuleModal}
          onManageFiles={openTopicMediaModal}
          showLightbox={showLightbox}
          markCompleted={markCompleted}
          moduleProgress={moduleProgress}
          isModuleDone={isModuleDone}
          ENDPOINT={ENDPOINT}
        />
      </main>
        </>
        :
        <CircularLoading />
      }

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
