// src/pages/cbt/CreatorTestDetails/CreatorTestDetails.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import QuestionBank from "../cbt/components/QuestionBank";
import ParticipantsList from "../cbt/components/ParticipantsList";
import TestSettings from "../cbt/TestSettings";
import {
  updateQuestion,
  deleteQuestion,
} from "../../src/services/questionService";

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
  const [status, setStatus] = useState("Online");

  useEffect(() => {
    // Mock loading
    setTimeout(() => {
      setTest({ title: "Sample Exam Test" });
    }, 500);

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

  const handleAddQuestion = async (question) => {
    // Add new question logic
    setQuestions((prev) => [...prev, question]);
  };

  const handleUpdateQuestion = async (updated) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === updated.id ? updated : q))
    );
  };

  const handleDeleteQuestion = async (qid) => {
    setQuestions((prev) => prev.filter((q) => q.id !== qid));
  };

  const handleUpdateTest = async (updated) => {
    setTest(updated);
  };

  const handleDeleteTest = async () => {
    toast.success("Test deleted successfully!");
    navigate("/cbt");
  };

  const tabVariants = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  };

  return (
    <div className="px-3 sm:px-6 py-4 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center sm:text-left">
          CBT Dashboard —{" "}
          <span className="text-teal-600">
            {test.title || "Untitled Test"}
          </span>
        </h1>

        {/* Status badge */}
        <div
          className={`self-center sm:self-auto text-sm font-medium px-3 py-1 rounded-full shadow w-fit mx-auto sm:mx-0 ${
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
      <div className="flex overflow-x-auto scrollbar-hide border-b border-gray-200">
        <div className="flex space-x-3 sm:space-x-6 min-w-max mx-auto sm:mx-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 sm:px-4 py-2 text-sm sm:text-base font-medium whitespace-nowrap transition-all rounded-t-lg ${
                activeTab === tab.id
                  ? "text-teal-600 border-b-2 border-teal-600"
                  : "text-gray-500 hover:text-teal-600"
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>
      </div>

      {/* Animated Tab Content */}
      <div className="relative min-h-[400px] mt-2 sm:mt-4">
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
