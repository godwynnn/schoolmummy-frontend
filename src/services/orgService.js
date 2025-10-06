// src/services/orgService.js

const BASE_URL = "/api/organizations";

// --- Get all orgs for user ---
export async function getUserOrganizations() {
  try {
    const response = await fetch(BASE_URL, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch organizations: ${response.status}`);
    }

    const data = await response.json();

    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.organizations)) return data.organizations;
    if (data && typeof data === "object") return [data];

    return [];
  } catch (error) {
    console.error("Error in getUserOrganizations:", error);
    return [];
  }
}

// --- Create a new organization ---
export async function createOrganization(orgData) {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(orgData),
    });

    if (!response.ok) {
      throw new Error(`Failed to create organization: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error in createOrganization:", error);
    throw error;
  }
}

// --- Delete an organization by ID ---
export async function deleteOrganization(orgId) {
  try {
    const response = await fetch(`${BASE_URL}/${orgId}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Failed to delete organization: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error("Error in deleteOrganization:", error);
    throw error;
  }
}
