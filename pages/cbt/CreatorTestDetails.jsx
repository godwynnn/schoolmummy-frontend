// src/pages/cbt/CreatorTestDetails/CreatorTestDetails.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import QuestionBank from "../cbt/components/QuestionBank";
import ParticipantsList from "../cbt/components/ParticipantsList";
import TestSettings from "../cbt/TestSettings"
import {
//   loadQuestions,
//   saveQuestion,
  updateQuestion,
  deleteQuestion,
//   syncQuestions,
} from "../../src/services/questionService";
// import {
//   loadTestDetails,
//   updateTest,
//   deleteTest,
//   syncTests,
// } from "../../src/services/testService";

const tabs = [
  { id: 0, title: "Question Bank" },
  { id: 1, title: "Participants" },
  { id: 2, title: "Settings" },
];

const CreatorTestDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(0);
  const [test, setTest] = useState({});
  const [questions, setQuestions] = useState([]);
  const [status, setStatus] = useState("Online"); // Online | Offline | Syncing

  // ------------------------------
  // Load initial data
  // ------------------------------
  useEffect(() => {
    const fetchData = async () => {
      try {
        const t = await loadTestDetails(id);
        setTest(t || {});
        const q = await loadQuestions(id);
        setQuestions(q || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();

    // Detect network status
    const updateNetworkStatus = () => {
      setStatus(navigator.onLine ? "Online" : "Offline");
    };
    window.addEventListener("online", updateNetworkStatus);
    window.addEventListener("offline", updateNetworkStatus);
    updateNetworkStatus();

    return () => {
      window.removeEventListener("online", updateNetworkStatus);
      window.removeEventListener("offline", updateNetworkStatus);
    };
  }, [id]);

  // ------------------------------
  // Background sync when online
  // ------------------------------
  useEffect(() => {
    const trySync = async () => {
      if (navigator.onLine) {
        setStatus("Syncing...");
        await syncQuestions();
        await syncTests();
        setStatus("Online");
        toast.success("All changes synced!");
      }
    };
    window.addEventListener("online", trySync);
    return () => window.removeEventListener("online", trySync);
  }, []);

  // ------------------------------
  // Handlers for Questions
  // ------------------------------
  const handleAddQuestion = async (question) => {
    const newQuestion = await saveQuestion(id, question);
    setQuestions((prev) => [...prev, newQuestion]);
  };

  const handleUpdateQuestion = async (updated) => {
    const newQs = await updateQuestion(id, updated);
    setQuestions(newQs);
  };

  const handleDeleteQuestion = async (qid) => {
    const newQs = await deleteQuestion(id, qid);
    setQuestions(newQs);
  };

  // ------------------------------
  // Handlers for Test Settings
  // ------------------------------
  const handleUpdateTest = async (updated) => {
    const newT = await updateTest(id, updated);
    setTest(newT);
  };

  const handleDeleteTest = async () => {
    await deleteTest(id);
    toast.success("Test deleted successfully!");
    navigate("/cbt");
  };

  // ------------------------------
  // Tab Animation Variants
  // ------------------------------
  const tabVariants = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header with Sync Status */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-800">
          CBT Dashboard — <span className="text-teal-600">{test.title || "Untitled Test"}</span>
        </h1>
        <div
          className={`text-sm font-medium px-3 py-1 rounded-full shadow ${
            status === "Online"
              ? "bg-green-100 text-green-700"
              : status === "Offline"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {status}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
              activeTab === tab.id
                ? "text-teal-600 border-b-2 border-teal-600"
                : "text-gray-500 hover:text-teal-600"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      {/* Animated Tab Content */}
      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          {activeTab === 0 && (
            <motion.div
              key="questions"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute w-full"
            >
              <QuestionBank
                testId={id}
                questions={questions}
                onAdd={handleAddQuestion}
                onUpdate={handleUpdateQuestion}
                onDelete={handleDeleteQuestion}
              />
            </motion.div>
          )}

          {activeTab === 1 && (
            <motion.div
              key="participants"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute w-full"
            >
              <ParticipantsList />
            </motion.div>
          )}

          {activeTab === 2 && (
            <motion.div
              key="settings"
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute w-full"
            >
              <TestSettings
                test={test}
                onUpdate={handleUpdateTest}
                onDelete={handleDeleteTest}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CreatorTestDetails;
