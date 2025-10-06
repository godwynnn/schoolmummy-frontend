import React, { useEffect, useState } from "react";
import { 
  getUserOrganizations, 
  createOrganization, 
  deleteOrganization 
} from "../../../src/services/orgService";

export default function OrganizationManagement() {
  const [orgs, setOrgs] = useState([]);
  const [newOrg, setNewOrg] = useState({ name: "", description: "", category: "Government" });

  // Load orgs on mount
  useEffect(() => {
    loadOrganizations();
  }, []);

  async function loadOrganizations() {
    const data = await getUserOrganizations();
    setOrgs(data);
  }

  async function handleCreate(e) {
    e.preventDefault();
    await createOrganization(newOrg);
    setNewOrg({ name: "", description: "", category: "Government" });
    loadOrganizations(); // refresh list
  }

  async function handleDelete(id) {
    await deleteOrganization(id);
    loadOrganizations(); // refresh after delete
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Organization Management</h1>

      {/* Create Form */}
      <form onSubmit={handleCreate} className="mb-6 space-y-3">
        <input
          type="text"
          placeholder="Organization Name"
          value={newOrg.name}
          onChange={(e) => setNewOrg({ ...newOrg, name: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Description"
          value={newOrg.description}
          onChange={(e) => setNewOrg({ ...newOrg, description: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <select
          value={newOrg.category}
          onChange={(e) => setNewOrg({ ...newOrg, category: e.target.value })}
          className="w-full border p-2 rounded"
        >
          <option value="Government">Government</option>
          <option value="Non-governmental">Non-governmental</option>
        </select>
        <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded">
          + Create Organization
        </button>
      </form>

      {/* Organization List */}
      <ul className="space-y-2">
        {orgs.map((org) => (
          <li key={org.id} className="flex justify-between items-center border p-3 rounded">
            <span>{org.name}</span>
            <button
              onClick={() => handleDelete(org.id)}
              className="text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
