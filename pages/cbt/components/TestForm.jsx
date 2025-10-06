// TestForm.jsx
import React, { useState } from "react";
import { createTest, updateTest } from "../../../src/services/cbtService";
import Input from "../../../components/Input";
import CustomSelect from "../../../components/CustomSelect";

export default function TestForm({ initial = {}, onSaved, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || "",
    mode: initial.mode || "class", // class | competition
    scope: initial.scope || "my_class",
    classId: initial.classId || initial.className || "",
    subjectId: initial.subjectId || initial.subjectName || "",
    testType: initial.testType || "test",
    numberOfOptions: initial.numberOfOptions || 4,
    startAt: initial.startAt ? toDateTimeLocal(initial.startAt) : "",
    endAt: initial.endAt ? toDateTimeLocal(initial.endAt) : "",
    // Competition-specific
    competitionName: initial.competitionName || "",
    organizer: initial.organizer || "me", // me | organization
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
    isBasicEducation: initial.isBasicEducation || false,
    educationClasses: initial.educationClasses || [],
    educationSubjects: initial.educationSubjects || [],
    maxParticipants: initial.maxParticipants || "",
  });

  const [saving, setSaving] = useState(false);

  function change(e) {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({
      ...s,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function toggleArrayValue(name, value) {
    setForm((s) => {
      const arr = s[name] || [];
      return arr.includes(value)
        ? { ...s, [name]: arr.filter((v) => v !== value) }
        : { ...s, [name]: [...arr, value] };
    });
  }

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        mode: form.mode,
        scope: form.scope,
        classId: form.classId || undefined,
        subjectId: form.subjectId || undefined,
        testType: form.testType,
        numberOfOptions: Number(form.numberOfOptions) || 4,
        startAt: form.startAt
          ? new Date(form.startAt).toISOString()
          : undefined,
        endAt: form.endAt ? new Date(form.endAt).toISOString() : undefined,
        ...(form.mode === "competition"
          ? {
              competitionName: form.competitionName,
              organizer: form.organizer,
              organizationId:
                form.organizer === "organization"
                  ? form.organizationId
                  : undefined,
              competitionDate: form.competitionDate
                ? new Date(form.competitionDate).toISOString()
                : undefined,
              applicationDeadline: form.applicationDeadline
                ? new Date(form.applicationDeadline).toISOString()
                : undefined,
              hasAgeLimit: form.hasAgeLimit,
              minAge: form.hasAgeLimit ? form.minAge : undefined,
              maxAge: form.hasAgeLimit ? form.maxAge : undefined,
              isBasicEducation: form.isBasicEducation,
              educationClasses: form.isBasicEducation
                ? form.educationClasses
                : [],
              educationSubjects: form.isBasicEducation
                ? form.educationSubjects
                : [],
              maxParticipants:
                Number(form.maxParticipants) || undefined,
            }
          : {}),
      };

      if (initial._id || initial.id) {
        await updateTest(initial._id || initial.id, payload);
      } else {
        await createTest(payload);
      }

      alert("✅ Saved successfully!");
      if (onSaved) onSaved(); // go back to CBTHome
    } catch (err) {
      console.error(err);
      alert("❌ Save failed. Check console for details.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="p-6 bg-white shadow-md rounded-2xl space-y-6"
    >
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
          name="title"
          value={form.title}
          onChange={change}
          required
        />
      </div>

      {/* Mode */}
      <div>

        <CustomSelect
        multiple
        options={[{title:"For my class/school", value:"class"},{title:"I want to host a competition", value:"competition"}]}
        label="Mode"
        name="mode"
        value={form.mode}
        onChange={change}
        required
        
        />
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Mode
        </label>
        <select
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
          name="mode"
          value={form.mode}
          onChange={change}
        >
          <option value="class">For my class/school</option>
          <option value="competition">I want to host a competition</option>
        </select>
      </div>

      {/* CLASS MODE FIELDS */}
      {form.mode === "class" && (
        <>
          {/* Scope */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Scope
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              name="scope"
              value={form.scope}
              onChange={change}
            >
              <option value="my_class">My class</option>
              <option value="form">Form</option>
              <option value="school">School</option>
              <option value="campus">Campus</option>
            </select>
          </div>

          {/* Class */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Class
            </label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              name="classId"
              value={form.classId}
              onChange={change}
              placeholder="e.g. SS1A"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              name="subjectId"
              value={form.subjectId}
              onChange={change}
              placeholder="e.g. Mathematics"
            />
          </div>

          {/* Test Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Test Type
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              name="testType"
              value={form.testType}
              onChange={change}
            >
              <option value="test">Test</option>
              <option value="midterm">Mid term exam</option>
              <option value="final">Final exam</option>
            </select>
          </div>

          {/* Number of Options */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Options per question
            </label>
            <input
              type="number"
              min="2"
              max="6"
              name="numberOfOptions"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={form.numberOfOptions}
              onChange={change}
            />
          </div>

          {/* Start */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start At
            </label>
            <input
              type="datetime-local"
              name="startAt"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={form.startAt}
              onChange={change}
            />
          </div>

          {/* End */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End At
            </label>
            <input
              type="datetime-local"
              name="endAt"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={form.endAt}
              onChange={change}
            />
          </div>
        </>
      )}

      {/* COMPETITION MODE FIELDS */}
      {form.mode === "competition" && (
        <>
          {/* Competition Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Competition Name
            </label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              name="competitionName"
              value={form.competitionName}
              onChange={change}
              placeholder="e.g. Math Olympiad"
            />
          </div>

          {/* Organizer */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Organizer
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              name="organizer"
              value={form.organizer}
              onChange={change}
            >
              <option value="me">Me</option>
              <option value="organization">Organization</option>
            </select>
          </div>

          {form.organizer === "organization" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Organization
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                name="organizationId"
                value={form.organizationId}
                onChange={change}
              >
                <option value="">-- Select --</option>
                <option value="org1">Organization 1</option>
                <option value="org2">Organization 2</option>
              </select>
            </div>
          )}

          {/* Competition Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Competition Date & Time
            </label>
            <input
              type="datetime-local"
              name="competitionDate"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={form.competitionDate}
              onChange={change}
            />
          </div>

          {/* Application Deadline */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Application Deadline
            </label>
            <input
              type="datetime-local"
              name="applicationDeadline"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              value={form.applicationDeadline}
              onChange={change}
            />
          </div>

          {/* Age Restriction */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Age Restriction?
            </label>
            <input
              type="checkbox"
              name="hasAgeLimit"
              checked={form.hasAgeLimit}
              onChange={change}
              className="mr-2"
            />
            <span>{form.hasAgeLimit ? "Yes" : "No"}</span>
          </div>

          {form.hasAgeLimit && (
            <div className="flex space-x-4">
              <input
                type="number"
                name="minAge"
                placeholder="Min Age"
                className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                value={form.minAge}
                onChange={change}
              />
              <input
                type="number"
                name="maxAge"
                placeholder="Max Age"
                className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                value={form.maxAge}
                onChange={change}
              />
            </div>
          )}

          {/* Basic Education */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              For Basic Education (Nursery – Secondary)?
            </label>
            <input
              type="checkbox"
              name="isBasicEducation"
              checked={form.isBasicEducation}
              onChange={change}
              className="mr-2"
            />
            <span>{form.isBasicEducation ? "Yes" : "No"}</span>
          </div>

          {form.isBasicEducation && (
            <>
              {/* Classes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Classes
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Nursery 1", "Primary 3", "JSS 2", "SS 1"].map((cls) => (
                    <label key={cls} className="flex items-center space-x-1">
                      <input
                        type="checkbox"
                        checked={form.educationClasses.includes(cls)}
                        onChange={() =>
                          toggleArrayValue("educationClasses", cls)
                        }
                      />
                      <span>{cls}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Subjects */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subjects
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Mathematics", "English", "Science"].map((subj) => (
                    <label key={subj} className="flex items-center space-x-1">
                      <input
                        type="checkbox"
                        checked={form.educationSubjects.includes(subj)}
                        onChange={() =>
                          toggleArrayValue("educationSubjects", subj)
                        }
                      />
                      <span>{subj}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Max Participants */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max Participants
            </label>
            <Input
              type="number"
              label={"Max Participants"}
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
              name="maxParticipants"
              value={form.maxParticipants}
              onChange={change}
              placeholder="e.g. 100"
            />
          </div>
        </>
      )}

      {/* Buttons */}
      <div className="flex items-center space-x-4 pt-4">
        <button
          type="submit"
          className="px-6 py-2 bg-teal-600 text-white rounded-lg shadow hover:bg-teal-700 transition disabled:opacity-50"
          disabled={saving}
        >
          {saving ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

/* helper */
function toDateTimeLocal(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
    d.getDate()
  )}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
