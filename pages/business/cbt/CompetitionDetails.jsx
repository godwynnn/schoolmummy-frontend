// src/modules/cbt/pages/CompetitionDetails.jsx
import React, { useEffect, useState } from "react";
import {
  getCompetition,
  getCompetitionQuestions,
  createCompetitionQuestion,
  deleteCompetitionQuestion,
  getCompetitionParticipants,
} from "../../src/services/cbtService";
import QuestionEditor from "../../pages/cbt/QuestionEditor";

export default function CompetitionDetails({ match }) {
  const id = match?.params?.id || window.location.pathname.split("/").pop();

  const [competition, setCompetition] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [showNew, setShowNew] = useState(false);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    try {
      const c = await getCompetition(id);
      const qs = await getCompetitionQuestions(id);
      const ps = await getCompetitionParticipants(id);
      setCompetition(c);
      setQuestions(qs);
      setParticipants(ps);
    } catch (e) {
      console.error(e);
    }
  }

  async function addQuestion(payload) {
    try {
      const created = await createCompetitionQuestion(id, payload);
      setQuestions((s) => [...s, created]);
      setShowNew(false);
    } catch (e) {
      alert("Failed to add question");
    }
  }

  async function removeQuestion(qId) {
    if (!window.confirm("Remove question?")) return;
    try {
      await deleteCompetitionQuestion(id, qId);
      setQuestions((s) => s.filter((q) => q._id !== qId));
    } catch (e) {
      alert("Failed to delete question");
    }
  }

  if (!competition) return <div className="uk-container">Loading…</div>;

  return (
    <div className="uk-container uk-margin">
      <h2 className="uk-heading-line">
        <span>{competition.title}</span>
      </h2>
      <p>
        Organizer:{" "}
        {competition.organizerType === "me"
          ? "Me"
          : competition.organizationName}
        <br />
        Date:{" "}
        {competition.competitionDate
          ? new Date(competition.competitionDate).toLocaleString()
          : "-"}
      </p>

      <ul uk-tab="true" className="uk-tab">
        <li className="uk-active">
          <a href="#questions">Questions</a>
        </li>
        <li>
          <a href="#participants">Participants</a>
        </li>
      </ul>

      <ul className="uk-switcher uk-margin">
        {/* Questions Tab */}
        <li>
          <div className="d-flex gap-2 uk-margin">
            <a
              role="button"
              onClick={() => setShowNew((s) => !s)}
              className="btn btn-outline-primary bg-primary-blue-light rounded-pill"
            >
              + Add Question
            </a>
          </div>

          {showNew && (
            <QuestionEditor
              onSave={addQuestion}
              onCancel={() => setShowNew(false)}
            />
          )}

          <ul className="uk-list uk-list-divider uk-margin-top">
            {questions.length === 0 && <li>No questions yet</li>}
            {questions.map((q) => (
              <li key={q._id} className="uk-padding-small uk-background-default">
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
                <a
                  role="button"
                  onClick={() => removeQuestion(q._id)}
                  className="btn btn-danger rounded-pill uk-margin-small-top"
                >
                  Remove
                </a>
              </li>
            ))}
          </ul>
        </li>

        {/* Participants Tab */}
        <li>
          <ul className="uk-list uk-list-striped">
            {participants.length === 0 && <li>No participants yet</li>}
            {participants.map((p) => (
              <li key={p._id} className="d-flex align-items-center gap-2">
                <img
                  src={p.avatar || "/default-avatar.png"}
                  alt=""
                  width="32"
                  height="32"
                  className="uk-border-circle"
                />
                {p.firstName} {p.lastName}
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </div>
  );
}
