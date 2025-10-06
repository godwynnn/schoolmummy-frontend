import React, { useEffect, useState } from "react";
import { getCompetitions, deleteCompetition } from "../../services/cbtService";
import { Link } from "react-router-dom";

export default function CompetitionList() {
  const [comps, setComps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const data = await getCompetitions();
      setComps(data);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this competition?")) return;
    await deleteCompetition(id);
    setComps((prev) => prev.filter((c) => c._id !== id));
  }

  return (
    <div className="uk-container uk-margin">
      <h2>Competitions</h2>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <div className="uk-child-width-1-3@m uk-grid-small" uk-grid="true">
          {comps.length === 0 && <p>No competitions found</p>}
          {comps.map((c) => (
            <div key={c._id}>
              <div className="uk-card uk-card-default uk-card-body uk-border-rounded">
                <h3 className="uk-card-title">{c.title}</h3>
                <p>
                  <strong>Organizer:</strong> {c.organizerType} <br />
                  <strong>Date:</strong>{" "}
                  {new Date(c.competitionDate).toLocaleString()} <br />
                  <strong>Deadline:</strong>{" "}
                  {new Date(c.applicationDeadline).toLocaleString()}
                </p>
                <div className="uk-flex uk-flex-between">
                  <Link
                    to={`/cbt/competitions/${c._id}`}
                    className="btn btn-outline-primary bg-primary-blue-light rounded-pill"
                  >
                    Open
                  </Link>
                  <a
                    role="button"
                    onClick={() => handleDelete(c._id)}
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
