// src/pages/cbt/CreatorTestDetails/CreatorTestDetails.jsx
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { submitRequest } from "../../../utils/submitRequest";
import ParticipantsList from "../classroom/cbt/components/ParticipantsList";
import QuestionBank from "../classroom/cbt/components/QuestionBank";
import TestSettings from "./test/components/TestSettings";

const tabs = [
  { id: 0, title: "Question Bank" },
  { id: 1, title: "Participants" },
  { id: 2, title: "Settings" },
];

const CreatorTestDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(0);
  const [test, setTest] = useState(null);
  const [questions, setQuestions] = useState([]);

  const { classProfile } = useOutletContext();

  useEffect(() => {
    if (id) {
      submitRequest({
        url: "/cbt/school/class/tests",
        method: "GET",
        params: {
          school_class_id: classProfile.school_class.id,
          school_id: classProfile.school.id,
        },
        onSuccess: (response) => {
          if (response.data)
            setTest(response.data.find((test) => test.id == id));
        },

        onError: (res) => {
          setTest(false);
        },
      });
    }
  }, [id]);

  const handleAddQuestion = async (question) => {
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
    navigate("..");
  };

  const tabVariants = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  };

  return (
    <div className="">
      {/* Header */}

      {test != null ? (
        <>
          <div className="p-2">
            <span className="text-gray-600">
              {test?.subject.name} - {test?.academic_cycle.name}{" "}
              {test?.academic_cycle.session.name}
            </span>
          </div>

          {/* Tabs */}
          <div className="flex overflow-x-auto scrollbar-hide border-b border-gray-200">
            <div className="flex justify-start gap-8 min-w-max w-full">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm sm:text-base font-medium whitespace-nowrap transition-all rounded-t-lg ${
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
                    test={test}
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
                    setTest={setTest}
                    onUpdate={handleUpdateTest}
                    onDelete={handleDeleteTest}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};

export default CreatorTestDetails;
