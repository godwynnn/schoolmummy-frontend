import { ChevronRight, Plus, School2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { submitRequest } from "../../../utils/submitRequest";

export default function TeacherLesson({ classroom }) {
  const { id: classroomId, lesson } = classroom;

  const [topics, setTopics] = useState([]);

  const [activeType, setActiveType] = useState("overview"); // overview | topic | module
  const [activeTopic, setActiveTopic] = useState(null);
  const [activeModule, setActiveModule] = useState(null);

  const [isLoading, setIsLoading] = useState(false);

  // ------------------------
  // INITIAL LOAD
  // ------------------------
  useEffect(() => {
    setTopics(classroom.lesson?.topics || []);
  }, [classroom]);

  // ------------------------
  // SAVE HANDLERS
  // ------------------------
  const saveTopic = (topic) => {
    const method = topic.id ? "PUT" : "POST";
    submitRequest({
      url: "/classroom/topics",
      method,
      data: topic,
      setIsLoading,
      onSuccess: (res) => {
        toast.success("Topic saved successfully");
        setTopics(res.topics);
        setActiveTopic(res.topics.find((t) => t.id === topic.id) || null);
        setActiveType("topic");
      },
      onError: () => toast.error("Failed to save topic"),
    });
  };

  const saveModule = (module) => {
    const method = module.id ? "PUT" : "POST";
    submitRequest({
      url: "/classroom/topics",
      method,
      data: module,
      setIsLoading,
      onSuccess: (res) => {
        toast.success("Module saved successfully");
        setTopics(res.topics);
        setActiveModule(
          res.topics.flatMap((t) => t.modules).find((m) => m.id === module.id)
        );
        setActiveType("module");
      },
      onError: () => toast.error("Failed to save module"),
    });
  };

  // ------------------------
  // TOPIC FORM
  // ------------------------
  const renderTopicEditor = () => {
    if (!activeTopic) return null;

    const handleChange = (field, val) => {
      setActiveTopic({ ...activeTopic, [field]: val });
    };

    return (
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-black dark:text-white mb-4">
          {activeTopic.id ? "Edit Topic" : "Create Topic"}
        </h1>

        <div className="grid gap-4">
          <Input
            label="Title"
            value={activeTopic.title}
            required
            onChange={(val) => handleChange("title", val)}
          />

          <Input
            label="Description"
            type="textarea"
            value={activeTopic.description || ""}
            onChange={(val) => handleChange("description", val)}
            max_char={500}
          />

          <Input
            label="Duration (minutes)"
            type="number"
            value={activeTopic.duration || 0}
            onChange={(val) => handleChange("duration", parseInt(val) || 0)}
          />

          <Input
            label="Country"
            value={activeTopic.country || ""}
            onChange={(val) => handleChange("country", val)}
          />

          <input
            type="file"
            onChange={(e) => handleChange("file", e.target.files[0])}
            className="border p-3 rounded-lg w-full dark:bg-background-dark"
          />

          <button
            onClick={() => saveTopic(activeTopic)}
            className="bg-primary text-white px-6 py-3 rounded-lg font-semibold"
          >
            Save Topic
          </button>
        </div>

        {/* Create Module Button */}
        {activeTopic.id && (
          <button
            onClick={() => {
              setActiveType("module");
              setActiveModule({
                topic: activeTopic.id,
                title: "",
                content_type: "",
                description: "",
                instruction: "",
                content: "",
                index: 0,
                points: 0,
                is_graded: false,
                file: null,
              });
            }}
            className="mt-6 flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium"
          >
            <Plus size={16} /> Create Module
          </button>
        )}
      </div>
    );
  };

  // ------------------------
  // MODULE FORM
  // ------------------------
  const renderModuleEditor = () => {
    if (!activeModule) return null;

    const handleChange = (field, val) => {
      setActiveModule({ ...activeModule, [field]: val });
    };

    return (
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-black dark:text-white mb-4">
          {activeModule.id ? "Edit Module" : "Create Module"}
        </h1>

        <div className="grid gap-4">
          <Input
            label="Title"
            value={activeModule.title}
            required
            onChange={(val) => handleChange("title", val)}
          />

          <Input
            label="Description"
            type="textarea"
            value={activeModule.description}
            onChange={(val) => handleChange("description", val)}
            max_char={500}
          />

          <Input
            label="Instruction"
            type="textarea"
            value={activeModule.instruction}
            onChange={(val) => handleChange("instruction", val)}
            max_char={500}
          />

          <Input
            label="Content"
            type="textarea"
            value={activeModule.content}
            onChange={(val) => handleChange("content", val)}
            max_char={5000}
          />

          <Input
            label="Points"
            type="number"
            value={activeModule.points}
            onChange={(val) => handleChange("points", parseInt(val) || 0)}
          />

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={activeModule.is_graded}
                onChange={(e) => handleChange("is_graded", e.target.checked)}
              />
              Is Graded
            </label>
          </div>

          <input
            type="file"
            onChange={(e) => handleChange("file", e.target.files[0])}
            className="border p-3 rounded-lg w-full dark:bg-background-dark"
          />

          <button
            onClick={() => saveModule(activeModule)}
            className="bg-primary text-white px-6 py-3 rounded-lg font-semibold"
          >
            Save Module
          </button>
        </div>
      </div>
    );
  };

  // ------------------------
  // MAIN PANEL
  // ------------------------
  const renderMainPanel = () => {
    if (activeType === "topic") return renderTopicEditor();
    if (activeType === "module") return renderModuleEditor();
    return (
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-black dark:text-white mb-4">
          Lesson Overview
        </h1>
        <p className="text-gray-600 dark:text-gray-400">{lesson.description}</p>
      </div>
    );
  };

  // ------------------------
  // SIDEBAR
  // ------------------------
  return (
    <div className="flex min-h-screen">
      <aside className="w-72 flex-shrink-0 bg-white dark:bg-background-dark border-r border-gray-200 dark:border-gray-800 p-4 flex flex-col">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <School2 />
          </div>
          <h1 className="text-lg font-bold text-black dark:text-white">
            {lesson.title}
          </h1>
        </div>

        {/* Create Topic */}
        <Button
          onClick={() => {
            setActiveType("topic");
            setActiveTopic({ title: "", description: "", file: null });
          }}
          Icon={Plus}
          text={"Create topic"}
        />

        {/* Overview */}
        <button
          onClick={() => {
            setActiveType("lesson");
            setActiveTopic(classroom.lesson);
            setActiveModule(null);
          }}
          className={`px-3 py-2 rounded-md text-left mb-2 ${
            activeType === "overview"
              ? "bg-primary/10 text-primary"
              : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
          }`}
        >
          Overview
        </button>

        {/* Topics & Modules */}
        <div className="flex flex-col gap-1">
          {topics.map((topic) => (
            <details className="group" key={topic.id}>
              <summary
                onClick={() => {
                  setActiveType("topic");
                  setActiveTopic(topic);
                  setActiveModule(null);
                }}
                className={`flex cursor-pointer justify-between gap-3 rounded-lg px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800`}
              >
                {topic.title}
                <ChevronRight className="transition-transform duration-200 group-open:rotate-90" />
              </summary>

              <div className="pl-4 mt-2 flex flex-col gap-1 border-l-2 border-gray-200 dark:border-gray-700">
                {topic.modules?.map((module) => (
                  <div
                    key={module.id}
                    onClick={() => {
                      setActiveType("module");
                      setActiveModule(module);
                      setActiveTopic(topic);
                    }}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer ${
                      activeModule?.id === module.id
                        ? "bg-primary/10 text-primary"
                        : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    {module.title} ({module.content_type})
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
      </aside>

      <main className="flex-1 p-10">{renderMainPanel()}</main>
    </div>
  );
}
