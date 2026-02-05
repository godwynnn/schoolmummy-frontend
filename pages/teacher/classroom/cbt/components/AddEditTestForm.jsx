// src/pages/cbt/CreateClassTest.jsx
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../../components/Button";
import Input from "../../../../../components/Input";
import { useLoadingContext } from "../../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../../contexts/ModalContext";
import { usePlanContext } from "../../../../../contexts/PlanContext";
import { submitRequest } from "../../../../../utils/submitRequest";

export default function AddEditTestForm({
  classroom,
  setTests,
  setTest,
  test,
}) {
  // const { schools } = useSchoolsContext();,
  const { setIsLoading } = useLoadingContext();
  const { plan } = usePlanContext();
  const { setModalStatus } = useModalContext();

  const [loading, setLoading] = useState(false);
  const [btnDisabled, setBtnStatus] = useState(true);

  const [form, setForm] = useState({
    title: test?.title || "",
    classroom: classroom.id,
    description: test?.description || "",
    score: test?.score || 1,
    duration: test?.duration || 60,
    no_of_options_per_questions: test?.no_of_options_per_questions || 4,
    competition_date: new Date(test?.competition_date) || "",
  });

  // ✅ Enable or disable submit button
  useEffect(() => {
    const { ...rest } = form; // 🚫 exclude academic_cycle
    const hasEmpty = Object.values(rest).some((val) => val === "");
    setBtnStatus(hasEmpty);
  }, [form]);

  const submitAddTestForm = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoading(true);

    submitRequest({
      url: "/cbt/classroom/tests",
      method: "POST",
      data: form,
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(false);
        setLoading(false);

        if (response.status === "success") {
          if (test) {
            setTest(response.data);
          } else {
            setTests?.((prev) => [...prev, response.data]);
          }
          setModalStatus(false);

          toast.success("Test created sucessfully");
        } else {
          setIsLoading(false);
          setLoading(false);
          toast.error(response.error || "Failed to create test.");
        }
      },
      onError: (res) => {
        setIsLoading(false);
        setLoading(false);
        toast.error(res.error || "Error creating test.");
      },
    });
  };

  // console.log(classroom)

  return (
    <form onSubmit={submitAddTestForm} className="space-y-4">
      <Input
        label="Title"
        name="title"
        value={form.title}
        onChange={(val) => setForm((p) => ({ ...p, title: val }))}
        required
      />
      <Input
        type={"textarea"}
        label="Description"
        name="description"
        aiAssist={!(plan.name.toLowerCase() == "free")}
        value={form.description}
        onChange={(val) => setForm((p) => ({ ...p, description: val }))}
        required
      />

      <Input
        type="number"
        min="10"
        max="120"
        label="Duration (minutes)"
        name="duration"
        value={form.duration}
        onChange={(val) => setForm((p) => ({ ...p, duration: val }))}
        required
      />

      <Input
        type="number"
        min="2"
        max="6"
        label="Score per Question"
        name="no_of_score_per_question"
        value={form.score}
        onChange={(val) => setForm((p) => ({ ...p, score: val }))}
        required
      />
      <Input
        type="number"
        min="2"
        max="6"
        label="Number of Options per Question"
        name="no_of_options_per_questions"
        value={form.no_of_options_per_questions}
        onChange={(val) =>
          setForm((p) => ({ ...p, no_of_options_per_questions: val }))
        }
        required
      />
      <Input
        type="datetime-local"
        label="Test Date and Time"
        name="competition_date"
        value={form.competition_date}
        onChange={(val) => setForm((p) => ({ ...p, competition_date: val }))}
        required
      />

      <div className="flex justify-center pt-4">
        <Button
          type="submit"
          text={"Create Test"}
          isLoading={loading}
          disabled={btnDisabled || loading}
          className="px-5 py-2 bg-sky-600 text-white rounded-xl hover:bg-sky-700 transition-all disabled:opacity-60"
        />
      </div>
    </form>
  );
}
