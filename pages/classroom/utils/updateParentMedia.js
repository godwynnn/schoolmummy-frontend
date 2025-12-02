/**
 * Updates media for any parent object inside classroom state.
 *
 * @param {Function} setClassroom
 * @param {"topic"|"module"} parentType
 * @param {String|Number} parentId
 * @param {Array} newMedia
 */
export default function updateParentMedia(
  setClassroom,
  parentType,
  parentId,
  newMedia
) {
  setClassroom((prev) => ({
    ...prev,

    lessons: prev.lessons.map((lesson) => ({
      ...lesson,

      topics: lesson.topics.map((topic) => {
        // Update topic media
        if (parentType === "topic" && topic.id === parentId) {
          return {
            ...topic,
            media: [...(topic.media || []), ...newMedia],
          };
        }

        // Update module media
        if (parentType === "module") {
          return {
            ...topic,
            modules: topic.modules?.map((module) =>
              module.id === parentId
                ? {
                    ...module,
                    media: [...(module.media || []), ...newMedia],
                  }
                : module
            ),
          };
        }

        return topic;
      }),
    })),
  }));
}
