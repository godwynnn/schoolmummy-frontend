// Sidebar.jsx
import { ChevronRight, X } from "lucide-react";
import Button from "../../../components/Button";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";
import TopicForm from "./TopicForm";

export default function Sidebar({
  lesson,
  topicProgress,
  topics,
  activeTab,
  setTopics,
  activeTopic,
  activeModule,
  collapsedTopics,
  collapsedGroups,
  mobileOpen,
  setMobileOpen,
  onSelectOverview,
  onToggleTopic,
  onToggleGroup,
  onSelectTopic,
  onSelectModule,
  groupModules,
  classroom,
  setClassroom,
}) {
  const { setModalStatus } = useModalContext();
  const { user } = useUserContext();
  return (
    <>
      {/* Mobile topbar */}
      {/* <div className="lg:hidden w-full border-b p-3 flex items-center justify-between bg-white fixed z-40">
        <div className="text-sm font-semibold truncate">{lesson?.title}</div>
        <button onClick={() => setMobileOpen(true)}>
          <MenuIcon size={22} />
        </button>
      </div> */}

      {/* Sidebar */}
      <aside
        className={`fixed z-[999] inset-y-0 left-0 bg-white border-r border-gray-200 w-60 overflow-y-auto transform transition-transform
        lg:static lg:translate-x-0 
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Inside mobile header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 mt-20 top-0 bg-white z-50">
          {/* <div className="font-semibold">O</div> */}
          <button onClick={() => setMobileOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <div className="p-2 flex flex-col gap-10 border-gray-200 border-b">
            {classroom.user.id == user.id && (
              <Button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <TopicForm
                        lesson={lesson}
                        classroom={classroom}
                        setClassroom={setClassroom}
                        setTopics={setTopics}
                      />
                    ),
                    title: "Create Topic",
                  }))
                }
                text={"+ Create Topic"}
              />
            )}
            {/* Overview */}
            <button
              onClick={onSelectOverview}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
                activeTab === "overview"
                  ? "bg-teal-100 text-teal-700"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Overview
            </button>
          </div>

          {/* Topics */}
          <div className="h-screen pb-72 overflow-y-auto p-2">
            {topics.map((topic) => {
              const topicOpen = !collapsedTopics[topic.id]; // default collapsed
              const isTopicActive = activeTopic?.id === topic.id;

              const groups = groupModules(topic.modules || []);
              const progress =
                classroom.user.id != user.id && topicProgress(topic);
              return (
                <div key={topic.id} className="">
                  {/* Topic Header */}
                  <div
                    onClick={() => onToggleTopic(topic.id)}
                    className={`flex flex-col px-3 py-2 rounded-md cursor-pointer ${
                      isTopicActive
                        ? "bg-teal-100 text-teal-700"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <div className="flex items-center justify-between ">
                      <p
                        className="text-sm font-medium truncate flex-1"
                        onClick={() => onSelectTopic(topic)}
                      >
                        {topic.title}
                      </p>
                      <ChevronRight
                        size={14}
                        className={`transition-transform w-5 ${
                          topicOpen ? "rotate-90" : ""
                        }`}
                      />
                    </div>
                    {classroom.user.id != user.id && (
                      <div>
                        {/* {progress > 0 && (
                        <span className="text-sm text-gray-500">
                          {progress}%
                        </span>
                      )} */}
                        {progress > 0 && (
                          <div className="flex items-center">
                            <div className="w-full bg-gray-200 h-1 rounded-full mt-1">
                              <div
                                className="bg-teal-600 h-1 rounded-full"
                                style={{ width: `${progress}%` }}
                              ></div>
                            </div>
                            <span className="text-[6px] font-medium w-5 h-5 -ml-1 flex items-center justify-center rounded-full bg-teal-600 text-white">
                              {progress}%
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Topic Groups */}
                  {topicOpen &&
                    Object.entries(groups).map(([ctype, modules]) => {
                      const groupKey = `${topic.id}__${ctype}`;
                      const groupOpen = !collapsedGroups[groupKey];

                      return (
                        <div key={ctype} className="ml-4 mt-1">
                          {/* Group header */}
                          <div
                            onClick={() => onToggleGroup(topic.id, ctype)}
                            className="flex items-center justify-between px-2 py-1 rounded-md hover:bg-gray-100 cursor-pointer"
                          >
                            <div className="text-xs font-semibold uppercase text-gray-700">
                              {ctype}
                            </div>

                            <ChevronRight
                              size={12}
                              className={`transition-transform w-5 ${
                                groupOpen ? "rotate-90" : ""
                              }`}
                            />
                          </div>

                          {/* Modules */}
                          {groupOpen && (
                            <div className="mt-1 ml-2 space-y-1">
                              {modules.map((mod) => (
                                <div
                                  key={mod.id}
                                  onClick={() => onSelectModule(topic, mod)}
                                  className={`px-2 py-1 rounded-md text-sm cursor-pointer ${
                                    activeModule?.id === mod.id
                                      ? "bg-teal-100 text-teal-700"
                                      : "text-gray-700 hover:bg-gray-100"
                                  }`}
                                >
                                  {mod.title}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
