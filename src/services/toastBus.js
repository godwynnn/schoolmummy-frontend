// src/services/toastBus.js
const listeners = new Set();

export const toastBus = {
  subscribe(callback) {
    listeners.add(callback);
    return () => listeners.delete(callback);
  },
  emit(message, type = "info") {
    for (const cb of listeners) cb({ message, type });
  },
};
