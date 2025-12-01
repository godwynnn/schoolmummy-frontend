import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import Input from "../../../components/Input";

/**
 * LessonOverviewForm
 * Props:
 *  - lesson: object
 *  - onSave(updatedLesson) -> parent handles API call
 */
export default function LessonOverviewForm({ lesson, onSave }) {
  const [form, setForm] = useState({
    title: lesson?.title || "",
    description: lesson?.description || "",
    instruction: lesson?.instruction || "",
    file: null,
  });

  useEffect(() => {
    setForm({
      title: lesson?.title || "",
      description: lesson?.description || "",
      instruction: lesson?.instruction || "",
      file: null,
    });
  }, [lesson]);

  const handleChange = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-black dark:text-white mb-4">Lesson Overview</h1>

      <div className="grid gap-4">
        <Input label="Title" value={form.title} required onChange={(v) => handleChange("title", v)} />
        <Input label="Description" type="textarea" value={form.description} onChange={(v) => handleChange("description", v)} max_char={2000} />
        <Input label="Instruction" type="textarea" value={form.instruction} onChange={(v) => handleChange("instruction", v)} max_char={2000} />

        <input type="file" onChange={(e) => handleChange("file", e.target.files[0])} className="border p-3 rounded-lg w-full dark:bg-background-dark" />

        <div className="flex gap-3">
          <Button onClick={() => onSave(form)} text="Save Lesson" />
        </div>
      </div>
    </div>
  );
}
