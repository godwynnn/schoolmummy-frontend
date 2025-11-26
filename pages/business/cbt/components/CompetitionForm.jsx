// src/modules/cbt/components/CompetitionForm.jsx
import React, { useState } from "react";
import { createCompetition, updateCompetition } from "../src/services/cbtService";

export default function CompetitionForm({ initial = {}, onSaved, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || "",
    organizerType: initial.organizerType || "me", // 'me' or 'organization'
    organizationId: initial.organizationId || "",
    competitionDate: initial.competitionDate
      ? toDateTimeLocal(initial.competitionDate)
      : "",
    applicationDeadline: initial.applicationDeadline
      ? toDateTimeLocal(initial.applicationDeadline)
      : "",
    hasAgeLimit: initial.hasAgeLimit || false,
    minAge: initial.minAge || "",
    maxAge: initial.maxAge || "",
    basicEducation: initial.basicEducation || false,
    classes: initial.classes || [],
    subjects: initial.subjects || [],
  });

  const [saving, setSaving] = useState(false);

  function change(e) {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({
      ...s,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      if (initial._id) {
        await updateCompetition(initial._id, form);
      } else {
        await createCompetition(form);
      }
      onSaved && onSaved();
    } catch (err) {
      console.error(err);
      alert("Failed to save competition");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="uk-form-stacked uk-padding" onSubmit={submit}>
      <div className="uk-margin">
        <label className="uk-form-label">Title</label>
        <input
          className="uk-input"
          name="title"
          value={form.title}
          onChange={change}
          required
        />
      </div>

      <div className="uk-margin">
        <label className="uk-form-label">Organizer</label>
        <select
          className="uk-select"
          name="organizerType"
          value={form.organizerType}
          onChange={change}
        >
          <option value="me">Me</option>
          <option value="organization">Organization</option>
        </select>
      </div>

      {form.organizerType === "organization" && (
        <div className="uk-margin">
          <label className="uk-form-label">Organization ID</label>
          <input
            className="uk-input"
            name="organizationId"
            value={form.organizationId}
            onChange={change}
          />
        </div>
      )}

      <div className="uk-grid-small uk-child-width-1-2@m" uk-grid="true">
        <div>
          <label className="uk-form-label">Competition Date</label>
          <input
            className="uk-input"
            type="datetime-local"
            name="competitionDate"
            value={form.competitionDate}
            onChange={change}
          />
        </div>

        <div>
          <label className="uk-form-label">Application Deadline</label>
          <input
            className="uk-input"
            type="datetime-local"
            name="applicationDeadline"
            value={form.applicationDeadline}
            onChange={change}
          />
        </div>
      </div>

      <div className="uk-margin">
        <label>
          <input
            type="checkbox"
            className="uk-checkbox uk-margin-small-right"
            name="hasAgeLimit"
            checked={form.hasAgeLimit}
            onChange={change}
          />
          Has Age Limit
        </label>
      </div>

      {form.hasAgeLimit && (
        <div className="uk-grid-small uk-child-width-1-2@m" uk-grid="true">
          <div>
            <label className="uk-form-label">Min Age</label>
            <input
              className="uk-input"
              type="number"
              name="minAge"
              value={form.minAge}
              onChange={change}
            />
          </div>
          <div>
            <label className="uk-form-label">Max Age</label>
            <input
              className="uk-input"
              type="number"
              name="maxAge"
              value={form.maxAge}
              onChange={change}
            />
          </div>
        </div>
      )}

      <div className="uk-margin">
        <label>
          <input
            type="checkbox"
            className="uk-checkbox uk-margin-small-right"
            name="basicEducation"
            checked={form.basicEducation}
            onChange={change}
          />
          For Basic Education (Nursery - Secondary)
        </label>
      </div>

      {/* Add class/subject multi-select UI here if needed */}

      <div className="uk-margin-top d-flex gap-2">
        <button
          type="submit"
          className="btn btn-outline-primary bg-primary-blue-light rounded-pill"
          disabled={saving}
        >
          {saving ? "Saving…" : "Save"}
        </button>
        <a
          role="button"
          onClick={onCancel}
          className="btn btn-danger rounded-pill"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}

function toDateTimeLocal(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
    d.getDate()
  )}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
