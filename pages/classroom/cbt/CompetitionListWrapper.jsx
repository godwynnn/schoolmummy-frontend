// src/modules/cbt/pages/CompetitionListWrapper.jsx
import React, { useState } from "react";
import CompetitionList from "./components/CompetitionList";
import CompetitionForm from "./components/CompetitionForm";

export default function CompetitionListWrapper() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <CompetitionList onCreate={() => setShowForm(true)} />
      {showForm && (
        <div
          className="uk-modal uk-open"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="uk-modal-dialog uk-modal-body">
            <h3 className="uk-modal-title">Create Competition</h3>
            <CompetitionForm
              onSaved={() => {
                setShowForm(false);
                window.location.reload();
              }}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
