// src/services/testService.js
export const testService = {
  // ✅ Create a standard test
  async createTest(testData) {
    try {
      const res = await fetch("/api/tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(testData),
      });
      if (!res.ok) throw new Error("Failed to create test");
      return await res.json();
    } catch (err) {
      console.error("createTest error:", err);
      throw err;
    }
  },

  // ✅ Fetch all tests
  async getTests() {
    try {
      const res = await fetch("/api/tests");
      if (!res.ok) throw new Error("Failed to fetch tests");
      return await res.json();
    } catch (err) {
      console.error("getTests error:", err);
      return [];
    }
  },

  // ✅ Create a competition test
  async createCompetitionTest(competitionData) {
    try {
      const res = await fetch("/api/competitions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(competitionData),
      });
      if (!res.ok) throw new Error("Failed to create competition test");
      return await res.json();
    } catch (err) {
      console.error("createCompetitionTest error:", err);
      throw err;
    }
  },

  // ✅ Fetch all competition tests
  async getCompetitions() {
    try {
      const res = await fetch("/api/competitions");
      if (!res.ok) throw new Error("Failed to fetch competitions");
      return await res.json();
    } catch (err) {
      console.error("getCompetitions error:", err);
      return [];
    }
  },
};
