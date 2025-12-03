import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function LessonForm({ classroom, setClassroom, lesson }) {
  const { setModalStatus } = useModalContext();
  const { isLoading, setIsLoading } = useLoadingContext();

  /* ---------------------------------------
   * FORM STATE
   ---------------------------------------- */
  const [form, setForm] = useState({
    title: lesson?.title || "",
    description: lesson?.description || "",
    classroom_id: classroom?.id,
    lesson_id: lesson?.id || null,
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isInvalid = !form.title || !form.description || isLoading;

  /* ---------------------------------------
   * UPDATE CLASSROOM LESSONS AFTER SUCCESS
   ---------------------------------------- */
  const updateClassroomLessons = (resLesson) => {
    setClassroom((prev) => ({
      ...prev,
      lessons: lesson
        ? // UPDATE EXISTING LESSON
          prev.lessons.map((l) => (l.id === resLesson.id ? resLesson : l))
        : // ADD NEW LESSON
          [...prev.lessons, resLesson],
    }));
  };

  /* ---------------------------------------
   * SUBMIT FORM
   ---------------------------------------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    submitRequest({
      url: "/classroom/lessons",
      method: lesson ? "PUT" : "POST",
      data: form,
      setIsLoading,

      onSuccess: (res) => {
        if (res.status !== "success") {
          toast.error(res.error || "Something went wrong");
          return;
        }

        updateClassroomLessons(res.lesson);

        toast.success(`Lesson ${lesson ? "updated" : "created"} successfully`);
        setModalStatus({ isOpen: false });
      },

      onError: (err) => {
        toast.error(err?.error || "An error occurred");
      },
    });
  };

  /* ---------------------------------------
   * UI
   ---------------------------------------- */
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Title"
        value={form.title}
        required
        onChange={(val) => handleChange("title", val)}
      />

      <Input
        label="Description"
        type="textarea"
        value={form.description}
        required
        max_char={500}
        onChange={(val) => handleChange("description", val)}
      />

      <div className="flex justify-center">
        <Button
          disabled={isInvalid}
          text={lesson ? "Update Lesson" : "+ Create Lesson"}
        />
      </div>
    </form>
  );
}
