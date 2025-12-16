// TeacherLesson.jsx
import { useEffect, useState } from "react";
import { ENDPOINT } from "../../../../utils/env";
import { submitRequest } from "../../../../utils/submitRequest";

import AttachmentLightbox from "../../../../components/AttachmentLightbox";
import CircularLoading from "../../../../components/CircularLoading";
import { useModalContext } from "../../../../contexts/ModalContext";
import groupModules from "../../../../utils/groupModules";
import MediaForm from "../../components/MediaForm";
import ModuleForm from "../../components/ModuleForm";
import Sidebar from "../../components/Sidebar"; // same Sidebar used by StudentLesson
import TeacherMainPanel from "../../components/TeacherMainPanel"; // below
import TopicForm from "../../components/TopicForm";

export default function TeacherLesson({
  schoolProfile,
  classProfile,
  setSchoolProfile,
  lesson,
  lessons,
  setLesson,
  setLessonId,
  mobileOpen,
  setMobileOpen,
}) {
  const { id: classroomId } = classProfile.school_class;
  const { setModalStatus } = useModalContext();

  const [profile, setProfile] = useState(null);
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
  const [isLoading, setIsLoading] = useState(false);

  // initial load: keep topics in sync with incoming lesson
  useEffect(() => {
    console.log(lesson?.topics)
    console.log(lesson)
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
          classProfile={classProfile}
          schoolProfile={schoolProfile}
          topic={topic}
          setSchoolProfile={setSchoolProfile}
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
          schoolProfile={schoolProfile}
          classProfile={classProfile}
          topic={topic}
          setSchoolProfile={setSchoolProfile}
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
          classProfile={classProfile}
          schoolProfile={schoolProfile}
          module={module}
          setSchoolProfile={setSchoolProfile}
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
            setSchoolProfile((prev) => ({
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
  return (
    <div className="flex min-h-screen">
      {lesson != null ? (
        <>
          <Sidebar
            setLessonId={setLessonId}
            lesson = {lesson}
            lessons={lessons}
            setLesson = {setLesson}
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
            <TeacherMainPanel
              schoolProfile={schoolProfile}
              classProfile={classProfile}
              setSchoolProfile={setSchoolProfile}
              lesson = {lesson}
              setlesson = {setLesson}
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
