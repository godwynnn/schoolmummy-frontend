// StudentLesson.jsx
import { useEffect, useState } from "react";
import { ENDPOINT } from "../../../utils/env";
import { submitRequest } from "../../../utils/submitRequest";

import toast from "react-hot-toast";
import groupModules from "../../../utils/groupModules";
import MainPanel from "../components/MainPanel";
import Sidebar from "../components/Sidebar";

export default function StudentLesson({ classroom, setClassroom }) {
  const { id: classroomId, lesson } = classroom || {};

  const [topics, setTopics] = useState(lesson.topics);
  const [profile, setProfile] = useState(null);

  // navigation state
  const [activeTab, setActiveTab] = useState("overview"); // overview | topic | module
  const [activeTopic, setActiveTopic] = useState(null);
  const [activeModule, setActiveModule] = useState(null);

  // collapse state

  // keys: `${topicId}__${content_type}`
  const [collapsedTopics, setCollapsedTopics] = useState(() =>
    Object.fromEntries(topics.map((t) => [t.id, true]))
  );

  const [collapsedGroups, setCollapsedGroups] = useState({});
  // mobile sidebar
  const [mobileOpen, setMobileOpen] = useState(false);

  // loading
  const [isLoading, setIsLoading] = useState(false);

  // initial load
  useEffect(() => {
    setTopics(lesson?.topics || []);
    fetchProfile();
  }, [lesson]);

  // returns percentage of modules completed in a topic
  const topicProgress = (topic) => {
    if (!profile || !topic?.modules?.length) return 0;
    const completed = topic.modules.filter((m) => isModuleDone(m.id)).length;
    return Math.round((completed / topic.modules.length) * 100);
  };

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

  // mark module complete
  const markCompleted = (moduleId) => {
    submitRequest({
      url: "/classroom/mark-module-completed",
      method: "POST",
      data: { classroom_id: classroomId, module_id: moduleId },
      setIsLoading,
      onSuccess: (res) => {
        toast.success("Marked as completed");
        setProfile(res.profile);
      },
      onError: (response) => {
        toast.error(response.error || "An error occured");
      },
    });
  };

  const isModuleDone = (moduleId) =>
    profile?.modules_completed?.some((m) => m.id === moduleId);

  console.log(profile?.modules_completed);
  const moduleProgress = () => {
    if (!profile || !topics.length) return 0;
    const allModules = topics.flatMap((t) => t.modules || []);
    if (!allModules.length) return 0;
    const completed = allModules.filter((m) => isModuleDone(m.id)).length;
    return Math.round((completed / allModules.length) * 100);
  };

  // handlers for sidebar interactions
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

  return (
    <div className="flex min-h-screen">
      <Sidebar
        lesson={lesson}
        classroom={classroom}
        setClassroom={setClassroom}
        topics={topics}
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
        topicProgress={topicProgress}
        groupModules={groupModules}
      />

      <main className="flex-1 p-8 overflow-y-auto h-screen pb-60">
        <MainPanel
          lesson={lesson}
          classroom={classroom}
          activeTab={activeTab}
          activeTopic={activeTopic}
          activeModule={activeModule}
          markCompleted={markCompleted}
          moduleProgress={moduleProgress}
          isModuleDone={isModuleDone}
          ENDPOINT={ENDPOINT}
        />
      </main>
    </div>
  );
}
