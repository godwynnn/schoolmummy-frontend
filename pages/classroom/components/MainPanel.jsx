// MainPanel.jsx
import { Check } from "lucide-react";
import { useUserContext } from "../../../contexts/UserContext";
import RenderPreview from "./RenderPreview";

export default function MainPanel({
  lesson,
  activeTab,
  activeTopic,
  activeModule,
  markCompleted,
  classroom,
  moduleProgress,
  isModuleDone,
  ENDPOINT,
}) {

    const {user} = useUserContext()
  if (activeTab === "overview") {
    return (
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-black mb-4">{lesson?.title}</h1>
        <p className="text-gray-600 mb-6 whitespace-pre-line">{lesson?.description}</p>

        {lesson?.instruction && (
          <div className="mb-6">
            <p className="font-medium">Instruction</p>
            <p>{lesson.instruction}</p>
          </div>
        )}

        {lesson?.media?.length > 0 && (
          <section className="mb-6">
            <h3 className="font-medium mb-3">Attachments</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {lesson.media.map((f) => (
                <RenderPreview key={f.id} fileUrl={ENDPOINT + f.file} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (activeTab === "topic" && activeTopic) {
    return (
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">{activeTopic.title}</h2>
        {activeTopic.description && <p className="mb-4 whitespace-pre-line">{activeTopic.description}</p>}

        {activeTopic.media?.length > 0 && (
          <section className="mb-6">
            <h3 className="font-medium mb-3">Attachments</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {activeTopic.media.map((f) => (
                <RenderPreview key={f.id} fileUrl={ENDPOINT + f.file} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

if (activeTab === "module" && activeModule) {
  const moduleCompleted = isModuleDone(activeModule.id); // ✅ call function

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">{activeModule.title}</h2>

      {activeModule.description && <p className="mb-2"><strong>Description:</strong> {activeModule.description}</p>}
      {activeModule.content_type && <p className="mb-2"><strong>Type:</strong> {activeModule.content_type}</p>}
      {activeModule.points != null && <p className="mb-2"><strong>Points:</strong> {activeModule.points}</p>}
      {activeModule.instruction && <p className="mb-2 whitespace-pre-line"><strong>Instruction:</strong> {activeModule.instruction}</p>}
      {activeModule.content && <p className="mb-4 whitespace-pre-line"><strong>Content:</strong> {activeModule.content}</p>}

      {activeModule.media?.length > 0 && (
        <section className="mb-6">
          <h3 className="font-medium mb-3">Attachments / Media</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {activeModule.media.map((f) => (
              <RenderPreview key={f.id} fileUrl={ENDPOINT + f.file} />
            ))}
          </div>
        </section>
      )}

      {classroom.user.id !== user.id && (
        <button
          onClick={() => markCompleted(activeModule.id)}
          disabled={moduleCompleted} // ✅ disables if already completed
          className={`w-full mt-4 rounded-lg py-3 font-semibold flex items-center justify-center gap-2
            ${moduleCompleted
              ? "bg-gray-400 cursor-not-allowed text-gray-200"
              : "bg-teal-600 hover:bg-teal-700 text-white"}`}
        >
          <Check /> {moduleCompleted ? "Completed" : "Mark as complete"}
        </button>
      )}
    </div>
  );
}



  return <div className="text-gray-500">Select a topic or module to view details.</div>;
}
