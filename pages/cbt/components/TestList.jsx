import React, { useEffect, useState } from "react";
import { getTests, deleteTest } from "../../../src/services/cbtService";
import { Link } from "react-router-dom";

export default function TestList() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const data = await getTests();
      setTests(data);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this test?")) return;
    await deleteTest(id);
    setTests((prev) => prev.filter((t) => t._id !== id));
  }

  return (
    <div className="uk-container uk-margin">
      <h2>CBT Tests</h2>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <div className="uk-child-width-1-3@m uk-grid-small" uk-grid="true">
          {tests.length === 0 && <p>No tests found</p>}
          {tests.map((t) => (
            <div key={t._id}>
              <div className="uk-card uk-card-default uk-card-body uk-border-rounded">
                <h3 className="uk-card-title">{t.title}</h3>
                <p>
                  <strong>Class:</strong> {t.className} <br />
                  <strong>Subject:</strong> {t.subject} <br />
                  <strong>Type:</strong> {t.testType}
                </p>
                <div className="uk-flex uk-flex-between">
                  <Link
                    to={`/cbt/tests/${t._id}`}
                    className="btn btn-outline-primary bg-primary-blue-light rounded-pill"
                  >
                    Open
                  </Link>
                  <a
                    role="button"
                    onClick={() => handleDelete(t._id)}
                    className="btn btn-danger rounded-pill"
                  >
                    Delete
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
