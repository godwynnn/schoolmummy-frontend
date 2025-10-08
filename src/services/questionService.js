// /src/services/questionService.js
const STORAGE_KEY = "question_bank";
const SYNC_QUEUE_KEY = "question_sync_queue";

// --- Local helpers ---
const loadLocal = (key) => JSON.parse(localStorage.getItem(key) || "[]");
const saveLocal = (key, data) => localStorage.setItem(key, JSON.stringify(data));

/**
 * Fetch all questions (from localStorage)
 */
export async function fetchQuestions(testId) {
  const all = loadLocal(STORAGE_KEY);
  return all.filter((q) => q.testId === testId);
}

/**
 * Create a new manual question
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
 * Create an AI-generated question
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
 * Update an existing question
 */
export async function updateQuestion(id, updatedData) {
  const all = loadLocal(STORAGE_KEY);
  const idx = all.findIndex((q) => q.id === id);
  if (idx === -1) return null;

  all[idx] = { ...all[idx], ...updatedData, synced: false };
  saveLocal(STORAGE_KEY, all);
  addToSyncQueue({ action: "update", data: all[idx] });
  return all[idx];
}

/**
 * Delete a question
 */
export async function deleteQuestion(id) {
  const all = loadLocal(STORAGE_KEY);
  const filtered = all.filter((q) => q.id !== id);
  saveLocal(STORAGE_KEY, filtered);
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
      // 🔧 Replace this mock API call with your real backend POST/PUT/DELETE
      await fakeApiRequest(item);
    } catch (err) {
      console.warn("Sync failed for item:", item, err);
      remaining.push(item); // keep for next retry
    }
  }

  saveLocal(SYNC_QUEUE_KEY, remaining);
}

/**
 * Mock backend API call — replace this with real fetch/axios call
 */
async function fakeApiRequest(item) {
  // simulate random network success/failure
  await new Promise((res) => setTimeout(res, 300));
  if (Math.random() < 0.1) throw new Error("Network issue");

  console.log("✅ Synced:", item.action, item.data.text || item.data.id);
  return true;
}
