import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";

export default function TopicForm({ classroom, setClassroom,setLesson, lesson , topic = null}) {
  const { setModalStatus } = useModalContext();
  const { isLoading, setIsLoading } = useLoadingContext();
  /* ---------------------------------------
   * FORM STATE
   ---------------------------------------- */
  const [form, setForm] = useState({
    title: topic?.title || "",
    description: topic?.description || "",
    classroom: classroom?.id,
    lesson: lesson?.id,
    topic_id: topic?.id || null,
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isInvalid = !form.title || !form.description || isLoading;

  /* ---------------------------------------
   * UPDATE CLASSROOM AFTER SUCCESS
   ---------------------------------------- */
  const updateClassroomTopics = (resTopic) => {
    setClassroom((prev) => ({
      ...prev,
      lessons: prev.lessons.map((l) =>
        l.id === lesson.id
          ? {
              ...l,
              topics: topic
                ? // Update existing topic
                  l.topics.map((t) => (t.id === resTopic.id ? resTopic : t))
                : // Add new topic
                  [...l.topics, resTopic],
            }
          : l
      ),
    }));
  };

  /* ---------------------------------------
   * SUBMIT FORM
   ---------------------------------------- */
  const handleSubmit = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/classroom/topics",
      method: topic ? "PUT" : "POST",
      data: form,
      setIsLoading,
      onSuccess: (res) => {
        if (res.status !== "success") {
          toast.error(res.error || "Something went wrong");
          setLesson(res.lesson)
          return;
        } 

        toast.success(`Topic ${topic ? "updated" : "created"} successfully`);
        setModalStatus({ isOpen: false });
      },

      onError: (err) => {
        toast.error(err.error || "An error occurred");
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
      aiAssist = {true}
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
          text={topic ? "Update Topic" : "+ Create Topic"}
        />
      </div>
    </form>
  );
}
