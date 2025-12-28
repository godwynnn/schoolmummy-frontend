import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function TopicForm({ classProfile, schoolProfile, setLesson, lesson , topic = null}) {
  const { setModalStatus } = useModalContext();
  const { isLoading, setIsLoading } = useLoadingContext();
  /* ---------------------------------------
   * FORM STATE
   ---------------------------------------- */
  const [form, setForm] = useState({
    title: topic?.title || "",
    description: topic?.description || "",
    school_class: classProfile.school_class?.id,
    school_profile_id:schoolProfile.id,
    lesson: lesson?.id,
    topic_id: topic?.id || null,
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isInvalid = !form.title || !form.description || isLoading;


  /* ---------------------------------------
   * SUBMIT FORM
   ---------------------------------------- */
  const handleSubmit = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/teacher/school/topics",
      method: topic ? "PUT" : "POST",
      data: form,
      setIsLoading,
      onSuccess: (res) => {
        if (res.status !== "success") {
          toast.error(res.error || "Something went wrong");
          return;
        }
        setLesson((prev)=>({...prev, topics:[...prev.topics,res.data]}));
        toast.success(`Topic ${topic ? "updated" : "created"} successfully`);
        setModalStatus({ isOpen: false });
      },

      onError: (err) => {
        toast.error(err.error || String(err) || "An error occurred");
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
