// src/modules/cbt/pages/TestListWrapper.jsx
import { useState } from "react";
import TestForm from "../../components/TestForm";
import TestList from "../../components/TestList";

export default function TestListWrapper() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <TestList onCreate={() => setShowForm(true)} />
      {showForm && (
        <div
          className="uk-modal uk-open"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="uk-modal-dialog uk-modal-body">
            <h3 className="uk-modal-title">Create Test</h3>
            <TestForm
              onSaved={() => {
                setShowForm(false);
                window.location.reload(); // refresh list
              }}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
