import { useRef, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function ModuleForm({ topic, module, setClassroom }) {
  const fileInputRef = useRef(null);
  const { setModalStatus } = useModalContext();
  const { isLoading, setIsLoading } = useLoadingContext();

  // --------------------------------------------
  //  FORM STATE
  // --------------------------------------------
  const [form, setForm] = useState({
    title: module?.title || "",
    description: module?.description || "",
    instruction: module?.instruction || "",
    content_type: module?.content_type || "", // default
    points: module?.points || 0,
    is_graded: module?.is_graded || false,
    index: module?.index || 0,
    module: module?.id,
    topic: topic?.id,
    // ...module,
  });

  // --------------------------------------------
  // FILE PREVIEW
  // --------------------------------------------

  // --------------------------------------------
  // FORM CHANGE HANDLER
  // --------------------------------------------
  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // --------------------------------------------
  // SUBMIT
  // --------------------------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    submitRequest({
      url: "/classroom/modules",
      method: module ? "PUT" : "POST",
      data: form,
      setIsLoading,
      onSuccess: (response) => {
        if (response.status === "success") {
          setClassroom((prev) => {
            const updatedTopics = prev.lesson.topics.map((t) => {
              if (t.id !== topic.id) return t;

              // If module exists → update it
              if (module) {
                return {
                  ...t,
                  modules: t.modules.map((m) =>
                    m.id === module.id ? response.module : m
                  ),
                };
              }

              // If no module passed → create new module
              return {
                ...t,
                modules: [...t.modules, response.module],
              };
            });

            return {
              ...prev,
              lesson: {
                ...prev.lesson,
                topics: updatedTopics,
              },
            };
          });

          toast.success(
            `Module ${module ? "updated" : "created"} successfully`
          );
          setModalStatus({ isOpen: false });
        } else {
          toast.error(response.error || "An error occurred.");
        }
      },
      onError: (response) =>
        toast.error(response.error || "An error occurred."),
    });
  };

  console.log(form);
  const isFormInvalid =
    !form.title || !form.description || !form.content_type || isLoading;

  // --------------------------------------------
  // UI
  // --------------------------------------------
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
        onChange={(val) => handleChange("description", val)}
        max_char={500}
      />

      <Input
        label="Instruction"
        type="textarea"
        value={form.instruction}
        onChange={(val) => handleChange("instruction", val)}
        max_char={500}
      />

      {/* <Input
        label="Content (for reading modules)"
        type="textarea"
        value={form.content}
        onChange={(val) => handleChange("content", val)}
        max_char={5000}
      /> */}

      {/* Content Type */}

      <div>
        <CustomSelect
          creatable={true}
          value={form.content_type}
          label="Module content"
          options={[
            { value: "Reading", title: "Reading" },
            { value: "Video", title: "Video" },
            { value: "Activity", title: "Activity" },
            { value: "Assignment", title: "Assignment" },
          ]}
          onChange={(v) => {
            setForm((prev) => ({ ...prev, content_type: v }));
          }}
        />
      </div>

      {/* Points */}
      <Input
        label="Points (if graded)"
        type="number"
        value={form.points}
        onChange={(val) => handleChange("points", Number(val))}
      />

      {/* is_graded */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={form.is_graded}
          onChange={(e) => handleChange("is_graded", e.target.checked)}
        />
        <label className="text-sm">This module is graded</label>
      </div>
      {/* SUBMIT */}
      <div className="flex justify-center">
        <Button
          disabled={isFormInvalid}
          text={module ? "Update Module" : "+ Create Module"}
        />
      </div>
    </form>
  );
}
