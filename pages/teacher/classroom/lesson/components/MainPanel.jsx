// MainPanel.jsx
import { Check } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import MediaGrid from "../../../../../components/MediaGrid";
import { useUserContext } from "../../../../../contexts/UserContext";

export default function MainPanel({
  lessonId,
  lesson,
  setLesson,
  activeTab,
  activeTopic,
  activeModule,
  markCompleted,
  moduleProgress,
  isModuleDone,
  ENDPOINT,
}) {
  const { user } = useUserContext();
  const { classProfile } = useOutletContext();

  // useEffect(() => {
  //   if (classProfile.school_class) setLesson(classProfile.school_class?.lessons.find((l) => l.id == lessonId));
  // }, [classProfile.school_class, lessonId]);

  if (activeTab === "overview") {
    return (
      <div className="max-w-3xl">
        <p className="text-2xl font-medium mb-4">{lesson?.title}</p>
        <p className="text-gray-600 mb-6 whitespace-pre-line">
          {lesson?.description}
        </p>

        {lesson?.instruction && (
          <div className="mb-6">
            <p className="font-medium">Instruction</p>
            <p>{lesson.instruction}</p>
          </div>
        )}

        {lesson?.media?.length > 0 && (
          <section className="mb-6">
            <h3 className="font-medium mb-3">Attachments</h3>
            <div className="">
              <MediaGrid media={lesson.media} />
              {/* {lesson.media.map((f) => (
                <RenderPreview key={f.id} fileUrl={ENDPOINT + f.file} />
              ))} */}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (activeTab === "topic" && activeTopic) {
    return (
      <div className="max-w-3xl">
        <p className="text-2xl font-medium mb-4">{activeTopic.title}</p>
        {activeTopic.description && (
          <p className="mb-4 whitespace-pre-line">{activeTopic.description}</p>
        )}

        {activeTopic.media?.length > 0 && (
          <section className="mb-6">
            <h3 className="font-medium mb-3">Attachments</h3>
            <div className="">
              <MediaGrid media={activeTopic.media} />
              {/* {lesson.media.map((f) => (
                <RenderPreview key={f.id} fileUrl={ENDPOINT + f.file} />
              ))} */}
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
        <p className="text-2xl font-medium mb-4">{activeModule.title}</p>

        {activeModule.description && (
          <p className="mb-2">
            <strong>Description:</strong> {activeModule.description}
          </p>
        )}
        {activeModule.content_type && (
          <p className="mb-2">
            <strong>Type:</strong> {activeModule.content_type}
          </p>
        )}
        {activeModule.points != null && (
          <p className="mb-2">
            <strong>Points:</strong> {activeModule.points}
          </p>
        )}
        {activeModule.instruction && (
          <p className="mb-2 whitespace-pre-line">
            <strong>Instruction:</strong> {activeModule.instruction}
          </p>
        )}
        {activeModule.content && (
          <p className="mb-4 whitespace-pre-line">
            <strong>Content:</strong> {activeModule.content}
          </p>
        )}

        {activeModule.media?.length > 0 && (
          <section className="mb-6">
            <h3 className="font-medium mb-3">Attachments / Media</h3>
            <div className="">
              <MediaGrid media={activeModule.media} />
              {/* {lesson.media.map((f) => (
                <RenderPreview key={f.id} fileUrl={ENDPOINT + f.file} />
              ))} */}
            </div>
          </section>
        )}

        {classProfile.school_class?.user.id !== user.id && (
          <button
            onClick={() => markCompleted(activeModule.id)}
            disabled={moduleCompleted} // ✅ disables if already completed
            className={`w-full mt-4 rounded-lg py-3 font-semibold flex items-center justify-center gap-2
            ${
              moduleCompleted
                ? "bg-gray-400 cursor-not-allowed text-gray-200"
                : "bg-teal-600 hover:bg-teal-700 text-white"
            }`}
          >
            <Check /> {moduleCompleted ? "Completed" : "Mark as complete"}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="text-gray-500">
      Select a topic or module to view details.
    </div>
  );
}
