import {
  ChevronRight
} from "lucide-react";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";

export default function TopicItem({
    lesson,
  topic,
  topicProgress,
  activeModule,
  onSelectModule,
  onSelectTopic,
  groupModules,
  collapsedTopics,
  onToggleTopic,
  activeTopic,
  onToggleGroup,
  collapsedGroups,
}) {
  const { setModalStatus } = useModalContext();
  const { setConfirmStatus } = useConfirmContext();
  const topicOpen = !collapsedTopics[topic.id]; // default collapsed
  const isTopicActive = activeTopic?.id === topic.id;
  const {setIsLoading} = useLoadingContext()
  const { user } = useUserContext();
  const groups = groupModules(topic.modules || []);
  // const progress =  topicProgress(topic);

  // label visibility classes for topic More button:
  // visible if topic active OR hovered (group-hover)
  const topicMoreClass = `${
    isTopicActive
      ? "opacity-100 pointer-events-auto"
      : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
  } transition-opacity`;


  return (
    <div key={topic.id} className="">
      {/* Topic Header - use group so children can use group-hover */}
      <div
        className={`group flex flex-col px-3 py-2 rounded-md cursor-pointer ${
          isTopicActive
            ? "bg-teal-100 text-teal-700"
            : "hover:bg-gray-100 text-gray-700"
        }`}
      >
        <div className="flex flex-row items-center justify-between ">
          <p
            className="text-sm font-medium truncate flex-1"
            onClick={() => {
              onSelectTopic(topic);
              onToggleTopic(topic.id);
            }}
          >
            {topic.title}
          </p>


        </div>
{/* 
          <div>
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
          </div> */}
      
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
                  {modules.map((mod) => {
                    // label visibility classes for module More button:
                    // visible if module active OR hovered (group-hover)
                    const moduleMoreClass = `${
                      activeModule?.id === mod.id
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    } transition-opacity`;

                    return (
                      <div
                        key={mod.id}
                        onClick={() => onSelectModule(topic, mod)}
                        className={`group px-2 py-1 rounded-md text-sm cursor-pointer flex items-center justify-between ${
                          activeModule?.id === mod.id
                            ? "bg-teal-100 text-teal-700"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <span>{mod.title}</span>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
}
