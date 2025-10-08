// ✅ /src/services/questionService.js
const STORAGE_KEY = "question_bank";
const COMPETITION_KEY = "competition_questions";
const SYNC_QUEUE_KEY = "question_sync_queue";

// --- Local helpers ---
const loadLocal = (key) => JSON.parse(localStorage.getItem(key) || "[]");
const saveLocal = (key, data) => localStorage.setItem(key, JSON.stringify(data));

/**
 * Fetch all questions (for a test)
 */
export async function fetchQuestions(testId) {
  const all = loadLocal(STORAGE_KEY);
  return all.filter((q) => q.testId === testId);
}

/**
 * Fetch all questions (for a competition)
 */
export async function fetchCompetitionQuestions(competitionId) {
  const all = loadLocal(COMPETITION_KEY);

  // If no competition questions exist yet, generate mock data
  if (all.length === 0) {
    const sample = [
      {
        id: 101,
        competitionId,
        title: "What is 5 × 7?",
        options: [
          { title: "30", is_correct: false },
          { title: "35", is_correct: true },
          { title: "25", is_correct: false },
          { title: "40", is_correct: false },
        ],
        explanation: "5 multiplied by 7 equals 35.",
        aiGenerated: false,
      },
      {
        id: 102,
        competitionId,
        title: "The capital of France is?",
        options: [
          { title: "Madrid", is_correct: false },
          { title: "Paris", is_correct: true },
          { title: "London", is_correct: false },
          { title: "Berlin", is_correct: false },
        ],
        explanation: "Paris is the capital and most populous city of France.",
        aiGenerated: true,
      },
    ];
    saveLocal(COMPETITION_KEY, sample);
    return sample;
  }

  return all.filter((q) => q.competitionId === competitionId);
}

/**
 * Create a new manual question (for tests)
 */
export async function createQuestion(testId, text, options) {
  const all = loadLocal(STORAGE_KEY);
  const newQ = {
    id: Date.now(),
    testId,
    text,
    options,
    aiGenerated: false,
    synced: false,
  };
  all.push(newQ);
  saveLocal(STORAGE_KEY, all);
  addToSyncQueue({ action: "create", data: newQ });
  return newQ;
}

/**
 * Create an AI-generated question (for tests)
 */
export async function createAIQuestion(testId, text, options) {
  const all = loadLocal(STORAGE_KEY);
  const newQ = {
    id: Date.now(),
    testId,
    text,
    options,
    aiGenerated: true,
    synced: false,
  };
  all.push(newQ);
  saveLocal(STORAGE_KEY, all);
  addToSyncQueue({ action: "create", data: newQ });
  return newQ;
}

/**
 * Create or add competition question (manual or AI)
 */
export async function addCompetitionQuestion(competitionId, text, options, aiGenerated = false) {
  const all = loadLocal(COMPETITION_KEY);
  const newQ = {
    id: Date.now(),
    competitionId,
    title: text,
    options,
    aiGenerated,
    synced: false,
  };
  all.push(newQ);
  saveLocal(COMPETITION_KEY, all);
  addToSyncQueue({ action: "create_competition", data: newQ });
  return newQ;
}

/**
 * Update an existing question (for test or competition)
 */
export async function updateQuestion(id, updatedData) {
  let all = loadLocal(STORAGE_KEY);
  let keyUsed = STORAGE_KEY;

  // Check competitions if not found in tests
  let idx = all.findIndex((q) => q.id === id);
  if (idx === -1) {
    all = loadLocal(COMPETITION_KEY);
    keyUsed = COMPETITION_KEY;
    idx = all.findIndex((q) => q.id === id);
  }

  if (idx === -1) return null;

  all[idx] = { ...all[idx], ...updatedData, synced: false };
  saveLocal(keyUsed, all);
  addToSyncQueue({ action: "update", data: all[idx] });
  return all[idx];
}

/**
 * Delete a question
 */
export async function deleteQuestion(id) {
  let all = loadLocal(STORAGE_KEY);
  let keyUsed = STORAGE_KEY;
  let filtered = all.filter((q) => q.id !== id);

  // If not found in test questions, try competitions
  if (filtered.length === all.length) {
    all = loadLocal(COMPETITION_KEY);
    keyUsed = COMPETITION_KEY;
    filtered = all.filter((q) => q.id !== id);
  }

  saveLocal(keyUsed, filtered);
  addToSyncQueue({ action: "delete", data: { id } });
}

/**
 * Add unsynced item to sync queue
 */
function addToSyncQueue(item) {
  const queue = loadLocal(SYNC_QUEUE_KEY);
  queue.push(item);
  saveLocal(SYNC_QUEUE_KEY, queue);
}

/**
 * Sync questions to backend (retry-safe)
 */
export async function syncQuestions() {
  const queue = loadLocal(SYNC_QUEUE_KEY);
  if (queue.length === 0) return;

  const remaining = [];

  for (const item of queue) {
    try {
      await fakeApiRequest(item); // Replace with your real backend call
    } catch (err) {
      console.warn("Sync failed for item:", item, err);
      remaining.push(item); // keep for retry
    }
  }

  saveLocal(SYNC_QUEUE_KEY, remaining);
}

/**
 * Mock backend API call — replace this with real fetch/axios call
 */
async function fakeApiRequest(item) {
  await new Promise((res) => setTimeout(res, 300));
  if (Math.random() < 0.1) throw new Error("Network issue");
  console.log("✅ Synced:", item.action, item.data.text || item.data.id);
  return true;
}
