import { Check, ChevronRight, Info, Play, Radio, School2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ENDPOINT } from "../../../utils/env";
import RenderPreview from "../../../utils/RenderPreview"; // You said this exists already
import { submitRequest } from "../../../utils/submitRequest";

export default function StudentLesson({ classroom }) {
  const { id: classroomId, lesson } = classroom;

  const [topics, setTopics] = useState([]);
  const [profile, setProfile] = useState(null);

  // Sidebar navigation
  const [activeTab, setActiveTab] = useState("overview"); // DEFAULT TAB
  const [activeModule, setActiveModule] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  // Loading
  const [isLoading, setIsLoading] = useState(false);

  // --------------------------
  // INITIAL LOAD
  // --------------------------
  useEffect(() => {
    setTopics(classroom.lesson?.topics || []);
    fetchProfile();
  }, []);

  const fetchProfile = () => {
    submitRequest({
      url: "/classroom/profile",
      method: "GET",
      params: { classroom_id: classroomId },
      setIsLoading,
      onSuccess: (res) => setProfile(res.profile),
      onError: () => toast.error("Failed to load profile"),
    });
  };

  // --------------------------
  // COMPLETION
  // --------------------------
  const markCompleted = (moduleId) => {
    submitRequest({
      url: "/classroom/mark-module-completed",
      method: "POST",
      data: { classroom_id: classroomId, module_id: moduleId },
      setIsLoading,
      onSuccess: (res) => {
        toast.success("Module completed!");
        setProfile(res.profile);
      },
      onError: () => toast.error("Failed to save progress"),
    });
  };

  const isModuleDone = (moduleId) =>
    profile?.completed_modules?.some((m) => m.id === moduleId);

  const moduleProgress = () => {
    if (!profile || !topics.length) return 0;
    let allModules = topics.flatMap((t) => t.modules);
    if (!allModules.length) return 0;

    let completed = allModules.filter((m) => isModuleDone(m.id)).length;
    return Math.round((completed / allModules.length) * 100);
  };

  // --------------------------
  // MAIN CONTENT RENDER
  // --------------------------
  const renderBreadcrumbs = () => {
    if (activeTab === "overview")
      return (
        <nav className="mb-6 text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
          <span>{lesson?.title}</span>
          <ChevronRight />
          <span className="text-black dark:text-white font-medium">
            Overview
          </span>
        </nav>
      );

    if (!activeVideo)
      return (
        <p className="text-gray-400 dark:text-gray-500">
          Select a video to begin.
        </p>
      );

    return (
      <nav className="mb-6 text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
        <span>{activeModule?.title}</span>
        <ChevronRight />
        <span>Videos</span>
        <ChevronRight />
        <span className="text-black dark:text-white font-medium">
          {activeVideo?.title}
        </span>
      </nav>
    );
  };

  const renderMainContent = () => {
    // ---------------- OVERVIEW TAB ----------------
    if (activeTab === "overview") {
      return (
        <div className="max-w-2xl mx-auto">
          {renderBreadcrumbs()}

          <h1 className="text-black dark:text-white text-4xl font-black mb-6">
            {lesson?.title}
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed whitespace-pre-line">
            {lesson?.description}
          </p>

          <div>
            <p className="font-medium">Instruction</p>
            <p>{lesson?.instruction}</p>
          </div>

          {/* LESSON FILE PREVIEW */}
          {lesson?.file && (
            <div className="mt-5">
              <p className="font-medium">Attachment</p>

              <RenderPreview fileUrl={ENDPOINT + lesson.file} />
            </div>
          )}
        </div>
      );
    }

    // ---------------- VIDEO TAB ----------------
    if (!activeVideo)
      return (
        <p className="text-gray-400 dark:text-gray-500">
          Select a video to begin.
        </p>
      );

    return (
      <div className="max-w-4xl mx-auto">
        {renderBreadcrumbs()}

        {/* Title */}
        <div className="mb-8">
          <p className="text-black dark:text-white text-4xl font-black">
            {activeVideo.title}
          </p>
        </div>

        {/* Progress bar */}
        <div className="flex flex-col gap-3 p-6 bg-white dark:bg-background-dark dark:border dark:border-gray-800 rounded-xl mb-8">
          <div className="flex justify-between items-center">
            <p className="text-black dark:text-white font-medium">
              Module Progress
            </p>
            <p className="text-black dark:text-white text-sm">
              {moduleProgress()}%
            </p>
          </div>
          <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-2">
            <div
              className="h-2 rounded-full bg-primary"
              style={{ width: `${moduleProgress()}%` }}
            ></div>
          </div>
        </div>

        {/* Video + description + preview */}
        <div className="bg-white dark:bg-background-dark dark:border dark:border-gray-800 rounded-xl overflow-hidden">
          <div className="aspect-video bg-black flex items-center justify-center">
            <RenderPreview file={activeVideo.file} />
          </div>

          <div className="p-8">
            <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
              {activeVideo.title}
            </h2>

            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed whitespace-pre-line">
              {activeVideo.description}
            </p>

            <button
              onClick={() => markCompleted(activeModule?.id)}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-white font-semibold hover:bg-primary/90"
            >
              <Check />
              Mark as Complete
            </button>
          </div>
        </div>
      </div>
    );
  };

  // --------------------------
  // SIDEBAR
  // --------------------------
  return (
    <div className="flex min-h-screen">
      {/* SIDEBAR */}
      <aside className="w-60 flex-shrink-0 bg-white dark:bg-background-dark border-r border-gray-200 p-2 flex flex-col justify-between">
        <div>
          {/* Top Branding */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <School2 />
            </div>
            <h1 className="text-black dark:text-white text-lg font-bold">
              {lesson?.title}
            </h1>
          </div>

          {/* Overview link */}
          <div className="flex flex-col gap-1 mb-3">
            <button
              onClick={() => {
                setActiveTab("overview");
                setActiveVideo(null);
                setActiveModule(null);
              }}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer ${
                activeTab === "overview"
                  ? "bg-primary/10 text-primary"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <Info />
              <p className="text-sm font-medium">Overview</p>
            </button>
          </div>

          {/* Topics / Modules / Videos */}
          <div className="flex flex-col gap-1">
            {topics.map((topic) => (
              <details className="group" key={topic.id}>
                <summary className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800">
                  <p className="text-sm font-medium">{topic.title}</p>
                  <ChevronRight className="transition-transform duration-200 group-open:rotate-180" />
                </summary>

                {/* Modules */}
                <div className="pl-4 mt-2 flex flex-col gap-1 border-l-2 border-gray-200 dark:border-gray-700">
                  {topic.modules.map((module) => {
                    const isActive = activeModule?.id === module.id;

                    return (
                      <details
                        key={module.id}
                        className="group/sub"
                        open={isActive}
                        onClick={() => {
                          setActiveTab("video");
                          setActiveModule(module);
                        }}
                      >
                        <summary
                          className={`flex cursor-pointer justify-between gap-3 rounded-md px-3 py-2 ${
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                          }`}
                        >
                          <p className="text-sm font-medium">{module.title}</p>
                          <ChevronRight className="text-sm transition-transform duration-200 group-open/sub:rotate-180" />
                        </summary>

                        {/* Videos */}
                        <div className="flex flex-col mt-1">
                          {module.videos.map((video) => {
                            const videoActive = activeVideo?.id === video.id;
                            const done = isModuleDone(module.id);

                            return (
                              <div
                                key={video.id}
                                onClick={() => {
                                  setActiveTab("video");
                                  setActiveVideo(video);
                                  setActiveModule(module);
                                }}
                                className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer ${
                                  videoActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                                }`}
                              >
                                <Play />

                                <p className="text-sm flex-1 truncate">
                                  {video.title}
                                </p>

                                {done ? (
                                  <Check className="text-primary" />
                                ) : (
                                  <Radio className="text-gray-300 dark:text-gray-600" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </details>
                    );
                  })}
                </div>
              </details>
            ))}
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10">{renderMainContent()}</main>
    </div>
  );
}
