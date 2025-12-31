// ✅ /src/services/questionService.js
import { toast } from "react-hot-toast";
import { submitRequest } from "../../utils/submitRequest";


const STORAGE_KEY = "question_bank";
const COMPETITION_KEY = "competition_questions";
const COMPETITION_DETAILS_KEY = "competition_details";
const SYNC_QUEUE_KEY = "question_sync_queue";

// --- Local helpers ---
const loadLocal = (key) => JSON.parse(localStorage.getItem(key) || "[]");
const saveLocal = (key, data) => localStorage.setItem(key, JSON.stringify(data));

/**
 * Fetch all questions (for a test)
 */
export async function fetchQuestions(testId) {
  
  const res= await submitRequest({
    url:'/cbt/tests',
    params:{'q':testId},
    method:'GET',
    onSuccess:(response)=>{
      // console.log(response)
      // return response
    }
  })

  return res
  
  // const all = loadLocal(STORAGE_KEY);
  // return all.filter((q) => q.testId === testId);
}

/**
 * Fetch competition questions
 */
export async function fetchCompetitionQuestions(competitionId) {
  const all = loadLocal(COMPETITION_KEY);

  const res=await submitRequest({
    url:`/cbt/test/${competitionId}/start`,
    method:'GET',


  })
  console.log(res)
  
  if( res.status === 'success'){
    return res
  }else{
    toast.error(res.error)
  }

  // if (all.length === 0) {
  //   const sample = [
  //     {
  //       id: 101,
  //       competitionId,
  //       question: "What is 5 × 7?",
  //       options: [
  //         { title: "30", is_correct: false },
  //         { title: "35", is_correct: true },
  //         { title: "25", is_correct: false },
  //         { title: "40", is_correct: false },
  //       ],
  //       correctAnswer: "35",
  //       explanation: "5 multiplied by 7 equals 35.",
  //     },
  //     {
  //       id: 102,
  //       competitionId,
  //       question: "The capital of France is?",
  //       options: [
  //         { title: "Madrid", is_correct: false },
  //         { title: "Paris", is_correct: true },
  //         { title: "London", is_correct: false },
  //         { title: "Berlin", is_correct: false },
  //       ],
  //       correctAnswer: "Paris",
  //       explanation: "Paris is the capital and most populous city of France.",
  //     },
  //   ];
  //   saveLocal(COMPETITION_KEY, sample);
  //   return sample;
  // }

  // return all.filter((q) => q.competitionId === competitionId);
}

/**
 * ✅ Fetch competition details (title, duration, etc.)
 */
export async function fetchCompetitionDetails(competitionId) {
  const all = loadLocal(COMPETITION_DETAILS_KEY);

  // Try to find an existing record
  const found = all.find((c) => c.id === competitionId);
  if (found) return found;

  // Otherwise generate a mock competition detail
  const mock = {
    id: competitionId,
    title: `Competition #${competitionId}`,
    description: "A practice competition with sample questions.",
    duration_minutes: 7, // 👈 configurable countdown per competition
    total_questions: 2,
  };

  // Save mock for next time
  all.push(mock);
  saveLocal(COMPETITION_DETAILS_KEY, all);
  return mock;
}

/**
 * Create a new manual question (for tests)
 */
export async function createQuestion(testId, question) {

  const res= await submitRequest({
    url:`/cbt/question/${testId}`,
    data:question,
    method:'PUT',
    
  })
  console.log(res)
  if (res.status === 'success'){
    return res
  }else{
    showToast("Question update failed");
  }
  // const all = loadLocal(STORAGE_KEY);
  // const newQ = {
  //   id: Date.now(),
  //   testId,
  //   text,
  //   options,
  //   aiGenerated: false,
  //   synced: false,
  // };
  // all.push(newQ);
  // saveLocal(STORAGE_KEY, all);
  // addToSyncQueue({ action: "create", data: newQ });
  // return newQ;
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
 * Add a competition question (manual or AI)
 */
export async function addCompetitionQuestion(competitionId, text, options, aiGenerated = false) {
  const all = loadLocal(COMPETITION_KEY);
  const newQ = {
    id: Date.now(),
    competitionId,
    question: text,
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
 * Update a question
 */
export async function updateQuestion(id, updatedData) {
  // console.log(id)
  const res= await submitRequest({
    url:`/cbt/question/edit/${id}`,
    data:updatedData,
    method:'PUT',
    
  })
  if (res.status === 'success'){
    return res
  }else{
    showToast("Question update failed");
  }
  
  

  // let all = loadLocal(STORAGE_KEY);
  // let keyUsed = STORAGE_KEY;

  // // Check competitions if not found in tests
  // let idx = all.findIndex((q) => q.id === id);
  // if (idx === -1) {
  //   all = loadLocal(COMPETITION_KEY);
  //   keyUsed = COMPETITION_KEY;
  //   idx = all.findIndex((q) => q.id === id);
  // }

  // if (idx === -1) return null;

  // all[idx] = { ...all[idx], ...updatedData, synced: false };
  // saveLocal(keyUsed, all);
  // addToSyncQueue({ action: "update", data: all[idx] });
  // return all[idx];
}

/**
 * Delete a question
 */
export async function deleteQuestion(id) {
  let all = loadLocal(STORAGE_KEY);
  let keyUsed = STORAGE_KEY;
  let filtered = all.filter((q) => q.id !== id);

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
 * Sync questions to backend
 */
export async function syncQuestions() {
  const queue = loadLocal(SYNC_QUEUE_KEY);
  if (queue.length === 0) return;

  const remaining = [];

  for (const item of queue) {
    try {
      await fakeApiRequest(item);
    } catch (err) {
      console.warn("Sync failed for item:", item, err);
      remaining.push(item);
    }
  }

  saveLocal(SYNC_QUEUE_KEY, remaining);
}

/**
 * Mock API
 */
async function fakeApiRequest(item) {
  await new Promise((res) => setTimeout(res, 300));
  if (Math.random() < 0.1) throw new Error("Network issue");
  console.log("✅ Synced:", item.action, item.data.text || item.data.id);
  return true;
}
