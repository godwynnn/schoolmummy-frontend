// src/components/ToastManager.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toastBus } from "../services/toastBus";

const toastColors = {
  info: "bg-blue-500",
  success: "bg-green-500",
  error: "bg-red-500",
};

export default function ToastManager() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const unsubscribe = toastBus.subscribe(({ message, type }) => {
      const id = Date.now();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3000);
    });

    return unsubscribe;
  }, []);

  return (
    <div className="fixed top-5 right-5 z-50 space-y-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`text-white px-4 py-2 rounded-lg shadow-md ${toastColors[toast.type]}`}
          >
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
