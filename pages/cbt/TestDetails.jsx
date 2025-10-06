// src/modules/cbt/pages/TestDetails.jsx
import React, { useEffect, useState } from "react";
import {
  getTest,
  getQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  generateQuestionsAI,
} from "../../src/services/cbtService";
import QuestionEditor from "../../pages/cbt/QuestionEditor";

export default function TestDetails({ match }) {
  const id = match?.params?.id || window.location.pathname.split("/").pop();

  const [test, setTest] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showNew, setShowNew] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    try {
      const t = await getTest(id);
      const qs = await getQuestions(id);
      setTest(t);
      setQuestions(qs);
    } catch (e) {
      console.error(e);
    }
  }

  async function addQuestion(payload) {
    try {
      const created = await createQuestion(id, payload);
      setQuestions((s) => [...s, created]);
      setShowNew(false);
    } catch (e) {
      alert("Failed to add question");
    }
  }

  async function saveEdit(payload) {
    try {
      const updated = await updateQuestion(id, editing._id, payload);
      setQuestions((s) =>
        s.map((q) => (q._id === updated._id ? updated : q))
      );
      setEditing(null);
    } catch (e) {
      alert("Failed to update question");
    }
  }

  async function removeQuestion(qId) {
    if (!window.confirm("Remove question?")) return;
    try {
      await deleteQuestion(id, qId);
      setQuestions((s) => s.filter((q) => q._id !== qId));
    } catch (e) {
      alert("Failed to delete question");
    }
  }

  async function handleGenerateAI() {
    const desc = window.prompt("Describe the exam (topics, code, level):");
    const count = parseInt(window.prompt("Number of questions?", "5"), 10);
    if (!desc || !count) return;
    setGenerating(true);
    try {
      const res = await generateQuestionsAI({
        description: desc,
        numberOfQuestions: count,
        optionsPerQuestion: test?.numberOfOptions || 4,
      });
      for (const q of res.questions) {
        const created = await createQuestion(id, {
          title: q.title,
          options: q.options,
        });
        setQuestions((s) => [...s, created]);
      }
    } catch (e) {
      console.error(e);
      alert("AI generation failed");
    } finally {
      setGenerating(false);
    }
  }

  if (!test) return <div className="uk-container">Loading test…</div>;

  const editable = new Date(test.startAt) > new Date();

  return (
    <div className="uk-container uk-margin">
      <h2 className="uk-heading-line uk-text-bold">
        <span>{test.title}</span>
      </h2>
      <p>
        Class: {test.className || test.classId} | Subject:{" "}
        {test.subjectName || test.subjectId} | Type: {test.testType}
      </p>

      <div className="d-flex gap-2 uk-margin">
        {editable && (
          <a
            role="button"
            onClick={() => setShowNew((s) => !s)}
            className="btn btn-outline-primary bg-primary-blue-light rounded-pill"
          >
            + Add Question
          </a>
        )}
        {editable && (
          <a
            role="button"
            onClick={handleGenerateAI}
            className="btn btn-outline-primary rounded-pill"
            disabled={generating}
          >
            {generating ? "Generating…" : "Generate with AI"}
          </a>
        )}
      </div>

      {showNew && editable && (
        <QuestionEditor onSave={addQuestion} onCancel={() => setShowNew(false)} />
      )}

      <ul className="uk-list uk-list-divider uk-margin-top">
        {questions.length === 0 && <li>No questions yet</li>}
        {questions.map((q) => (
          <li key={q._id} className="uk-padding-small uk-background-default">
            <div className="d-flex justify-content-between">
              <div>
                <strong>{q.title}</strong>
                <ul className="uk-list uk-list-bullet uk-margin-small-top">
                  {q.options.map((o, i) => (
                    <li key={i}>
                      {o.is_correct ? (
                        <span className="uk-text-success">✔</span>
                      ) : (
                        <span className="uk-text-muted">○</span>
                      )}{" "}
                      {o.text}
                    </li>
                  ))}
                </ul>
              </div>
              {editable && (
                <div className="d-flex flex-column gap-1">
                  <a
                    role="button"
                    onClick={() => setEditing(q)}
                    className="btn btn-outline-primary rounded-pill uk-margin-small-bottom"
                  >
                    Edit
                  </a>
                  <a
                    role="button"
                    onClick={() => removeQuestion(q._id)}
                    className="btn btn-danger rounded-pill"
                  >
                    Remove
                  </a>
                </div>
              )}
            </div>

            {editing && editing._id === q._id && (
              <QuestionEditor
                question={q}
                onSave={saveEdit}
                onCancel={() => setEditing(null)}
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
