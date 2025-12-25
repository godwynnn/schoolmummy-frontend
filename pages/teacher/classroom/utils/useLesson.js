// hooks/useLesson.js
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { submitRequest } from "../../../../utils/submitRequest";

export default function useLesson(classroom, profile, reloadProfile) {
  const modules = useMemo(() => {
    if (!classroom?.topics) return [];
    return classroom.topics
      .flatMap((t) => t.modules)
      .sort((a, b) => a.index - b.index);
  }, [classroom]);

  const [activeIndex, setActiveIndex] = useState(0);

  const activeModule = modules[activeIndex] || null;

  const completedIds = profile?.modules_completed || [];

  const isCompleted = completedIds.includes(activeModule?.id);

  const markComplete = () => {
    submitRequest({
      url: "/classroom/complete-module",
      method: "POST",
      data: {
        classroom_id: classroom.id,
        module_id: activeModule.id,
      },
      onSuccess: () => {
        toast.success("Module completed!");
        reloadProfile();
      },
      onError: (err) =>
        toast.error(err?.error || "Unable to complete module"),
    });
  };

  const goNext = () => {
    if (activeIndex < modules.length - 1) setActiveIndex(activeIndex + 1);
  };

  const goPrev = () => {
    if (activeIndex > 0) setActiveIndex(activeIndex - 1);
  };

  return {
    modules,
    activeModule,
    activeIndex,
    setActiveIndex,
    isCompleted,
    goNext,
    goPrev,
    markComplete,
  };
}
