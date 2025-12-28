// TeacherLesson.jsx
import { useEffect, useState } from "react";
import { ENDPOINT } from "../../../../utils/env";

import AttachmentLightbox from "../../../../components/AttachmentLightbox";
import CircularLoading from "../../../../components/CircularLoading";
import { useModalContext } from "../../../../contexts/ModalContext";
import groupModules from "../../../../utils/groupModules";
import MediaForm from "../components/MediaForm";
import ModuleForm from "../components/ModuleForm";
import Sidebar from "../components/Sidebar"; // same Sidebar used by StudentLesson
import TeacherMainPanel from "../components/TeacherMainPanel"; // below
import TopicForm from "../components/TopicForm";

export default function TeacherLesson({
  classroom,
  setClassroom,
  lessonId,
  setLessonId,
  setLessons,
  setLesson,
  lessons,
  lesson,
  mobileOpen,
  setMobileOpen,
}) {
  const { id: classroomId } = classroom;
  const { setModalStatus } = useModalContext();

  const [topics, setTopics] = useState([]);

  useEffect(() => {
    if (classroom)
      setLesson(
        classroom.lessons.find((l) => l.id == lessonId) ||
          classroom.lessons?.[0]
      );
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
  }, [lesson]);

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
  return (
    <div className="flex min-h-screen">
      {lesson != null ? (
        <>
          <Sidebar
            setLesson={setLesson}
            lesson={lesson}
            setLessons={setLessons}
            lessons={lessons}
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

          <main className="flex-1 overflow-y-auto h-[calc(100vh-7.5rem)] w-full">
            <TeacherMainPanel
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
