// src/modules/cbt/components/QuestionEditor.jsx
import React, { useState } from "react";

export default function QuestionEditor({ question, onSave, onCancel }) {
  const [q, setQ] = useState(
    question || { title: "", options: [{ text: "", is_correct: false }] }
  );

  function changeTitle(e) {
    setQ((s) => ({ ...s, title: e.target.value }));
  }

  function setOptionText(i, val) {
    setQ((s) => {
      const opts = [...s.options];
      opts[i].text = val;
      return { ...s, options: opts };
    });
  }

  function toggleCorrect(i) {
    setQ((s) => {
      const opts = s.options.map((o, idx) => ({
        ...o,
        is_correct: idx === i,
      }));
      return { ...s, options: opts };
    });
  }

  function addOption() {
    setQ((s) => ({
      ...s,
      options: [...s.options, { text: "", is_correct: false }],
    }));
  }

  function removeOption(i) {
    setQ((s) => ({
      ...s,
      options: s.options.filter((_, idx) => idx !== i),
    }));
  }

  function save(e) {
    e.preventDefault();
    onSave(q);
  }

  return (
    <form onSubmit={save} className="uk-form-stacked uk-padding uk-background-muted uk-margin">
      <div className="uk-margin">
        <label className="uk-form-label">Question Title</label>
        <input
          type="text"
          value={q.title}
          onChange={changeTitle}
          className="uk-input"
          placeholder="Enter question"
          required
        />
      </div>

      <div className="uk-margin">
        <label className="uk-form-label">Options</label>
        {q.options.map((opt, i) => (
          <div key={i} className="d-flex align-items-center uk-margin-small">
            <input
              type="radio"
              checked={opt.is_correct}
              onChange={() => toggleCorrect(i)}
              className="uk-radio uk-margin-small-right"
            />
            <input
              type="text"
              value={opt.text}
              onChange={(e) => setOptionText(i, e.target.value)}
              className="uk-input uk-margin-small-right"
              placeholder={`Option ${i + 1}`}
              required
            />
            <a
              role="button"
              onClick={() => removeOption(i)}
              className="btn btn-danger rounded-pill"
            >
              ✕
            </a>
          </div>
        ))}
        <a
          role="button"
          onClick={addOption}
          className="btn btn-outline-primary bg-primary-blue-light rounded-pill uk-margin-top"
        >
          + Add Option
        </a>
      </div>

      <div className="d-flex gap-2 uk-margin-top">
        <button
          type="submit"
          className="btn btn-outline-primary bg-primary-blue-light rounded-pill"
        >
          Save
        </button>
        <a role="button" onClick={onCancel} className="btn btn-danger rounded-pill">
          Cancel
        </a>
      </div>
    </form>
  );
}
