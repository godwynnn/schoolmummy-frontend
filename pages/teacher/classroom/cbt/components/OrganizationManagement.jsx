// pages/cbt/components/OrganizationManagement.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomSelect from "../../../../../components/CustomSelect";
import Input from "../../../../../components/Input";
import {
  createOrganization,
  deleteOrganization,
  getUserOrganizations,
} from "../../../../../src/services/orgService";

export default function OrganizationManagement() {
  const navigate = useNavigate();
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "Government",
  });

  const loadOrgs = async () => {
    setLoading(true);
    try {
      const data = await getUserOrganizations();
      setOrgs(data || []);
    } catch (err) {
      console.error("Failed to load orgs", err);
      setOrgs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrgs();
    // optional: refresh when window focused
    const onFocus = () => loadOrgs();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  function change(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      alert("Organization name is required");
      return;
    }
    try {
      await createOrganization({
        name: form.name.trim(),
        description: form.description,
        category: form.category,
      });
      setForm({ name: "", description: "", category: "Government" });
      setShowForm(false);
      await loadOrgs();
      alert("Organization created");
    } catch (err) {
      console.error(err);
      alert("Failed to create organization");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this organization? This cannot be undone.")) return;
    try {
      await deleteOrganization(id);
      await loadOrgs();
      alert("Organization deleted");
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">
          Organization Management
        </h1>
        <div className="space-x-2">
          <button
            onClick={() => navigate(-1)}
            className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200"
          >
            Back
          </button>
          <button
            onClick={() => setShowForm((s) => !s)}
            className="px-3 py-1 bg-sky-600 text-white rounded hover:bg-sky-700"
          >
            {showForm ? "Close" : "+ Create New Organization"}
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="border p-4 rounded space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Organization Name
            </label>
            <Input
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Organization name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={change}
              className="w-full border rounded p-2"
              placeholder="Short description (optional)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <CustomSelect
              options={[
                { title: "Government", value: "Government" },
                { title: "Non-governmental", value: "Non-governmental" },
              ]}
              label="Category"
              name="category"
              value={form.category}
              onChange={change}
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-gray-200 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-sky-600 text-white rounded"
            >
              Save Organization
            </button>
          </div>
        </form>
      )}

      <div>
        <h2 className="text-lg font-medium mb-2">Your Organizations</h2>
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : orgs.length === 0 ? (
          <p className="text-gray-500">
            No organizations yet. Create one above.
          </p>
        ) : (
          <ul className="space-y-3">
            {orgs.map((org) => {
              const id = org.id ?? org._id ?? org.orgId ?? org.value;
              const name = org.name ?? org.title ?? org.orgName ?? String(id);
              const description = org.description ?? org.desc ?? "";
              const category = org.category ?? "";
              return (
                <li
                  key={id}
                  className="flex items-start justify-between p-3 border rounded"
                >
                  <div>
                    <div className="font-semibold">{name}</div>
                    <div className="text-sm text-gray-600">{description}</div>
                    {category && (
                      <div className="text-xs text-gray-500 mt-1 italic">
                        {category}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        // Optionally navigate to a detailed org page in future
                        // navigate(`/cbt/organizations/${id}`)
                        alert(`Org details placeholder: ${name}`);
                      }}
                      className="px-3 py-1 border rounded hover:bg-gray-50"
                    >
                      Open
                    </button>
                    <button
                      onClick={() => handleDelete(id)}
                      className="px-3 py-1 text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
