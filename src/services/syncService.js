// // src/services/syncService.js
// import { questionService } from "./questionService";
// import api from "./api";

// const STORAGE_KEY = "cbt_questions";

// export const syncService = {
//   async syncOfflineQuestions() {
//     const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
//     let syncedCount = 0;

//     for (const [testId, questions] of Object.entries(all)) {
//       const offlineQuestions = questions.filter((q) => q._offline);

//       for (const q of offlineQuestions) {
//         try {
//           // Try sending the offline question to backend
//           const { data } = await api.post(`/questions`, { testId, ...q });
//           // Replace offline record with synced one
//           all[testId] = all[testId].map((item) =>
//             item.id === q.id ? data : item
//           );
//           syncedCount++;
//         } catch (err) {
//           console.warn(`⚠️ Failed to sync question ${q.id}:`, err.message);
//         }
//       }
//     }

//     // Save updated local cache (removing _offline flags for synced ones)
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(all));

//     return syncedCount;
//   },

//   listenForReconnection() {
//     window.addEventListener("online", async () => {
//       console.log("🌐 Connection restored — syncing offline questions...");
//       const count = await this.syncOfflineQuestions();
//       if (count > 0) {
//         console.log(`✅ Synced ${count} offline question(s) successfully.`);
//       }
//     });
//   },
// };
