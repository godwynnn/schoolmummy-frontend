// src/components/SyncStatusIndicator.jsx
import React, { useEffect, useState } from "react";

export default function SyncStatusIndicator() {
  const [status, setStatus] = useState(navigator.onLine ? "online" : "offline");
  const [syncing, setSyncing] = useState(false);

  // Listen for network status changes
  useEffect(() => {
    const handleOnline = () => setStatus("online");
    const handleOffline = () => setStatus("offline");

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Optional: listen for custom sync events
    const handleSyncStart = () => setSyncing(true);
    const handleSyncEnd = () => setSyncing(false);

    window.addEventListener("sync-start", handleSyncStart);
    window.addEventListener("sync-end", handleSyncEnd);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("sync-start", handleSyncStart);
      window.removeEventListener("sync-end", handleSyncEnd);
    };
  }, []);

  const getColor = () => {
    if (syncing) return "text-yellow-500";
    if (status === "online") return "text-green-500";
    return "text-red-500";
  };

  const getLabel = () => {
    if (syncing) return "Syncing…";
    return status === "online" ? "Online" : "Offline";
  };

  return (
    <div
      className={`flex items-center gap-2 text-sm font-medium ${getColor()} transition-all`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          syncing
            ? "bg-yellow-500 animate-pulse"
            : status === "online"
            ? "bg-green-500"
            : "bg-red-500"
        }`}
      ></span>
      <span>{getLabel()}</span>
    </div>
  );
}
