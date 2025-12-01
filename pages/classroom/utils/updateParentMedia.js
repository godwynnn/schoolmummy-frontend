/**
 * Updates media for any parent object in the classroom state.
 *
 * @param {Function} setClassroom - React state setter
 * @param {String} parentType - "topic", "module", etc.
 * @param {String|Number} parentId - ID of the parent object
 * @param {Array} newMedia - Newly uploaded media array
 */
export default function updateParentMedia(setClassroom, parentType, parentId, newMedia) {
  setClassroom((prev) => ({
    ...prev,
    lesson: {
      ...prev.lesson,
      topics: prev.lesson.topics.map((topic) => {
        if (parentType === "topic" && topic.id === parentId) {
          return {
            ...topic,
            media: [...(topic.media || []), ...newMedia],
          };
        }

        if (parentType === "module") {
          return {
            ...topic,
            modules: topic.modules?.map((module) =>
              module.id === parentId
                ? { ...module, media: [...(module.media || []), ...newMedia] }
                : module
            ),
          };
        }

        return topic;
      }),
    },
  }));
}
