import React from "react";
import { useNavigate } from "react-router-dom";
import { ClipboardList, Trophy } from "lucide-react";
import { motion } from "framer-motion";

export default function CreateTestPage() {
  const navigate = useNavigate();

  const testOptions = [
    {
      title: "Create Class Test",
      desc: "Design and assign tests for your classrooms with flexible settings.",
      icon: ClipboardList,
      bg: "from-teal-400 to-teal-600",
      path: "../../cbt/create-class-test",
      delay: 0.1,
    },
    {
      title: "Create Competition Test",
      desc: "Host inter-school or public competitions for participants.",
      icon: Trophy,
      bg: "from-teal-400 to-teal-600",
      path: "../../cbt/create/competition",
      delay: 0.2,
    },
  ];

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-teal-700 mb-4">Create a Test</h1>
      <p className="text-gray-600 mb-10">
        Choose the type of test you want to create:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {testOptions.map((option, i) => (
          <motion.div
            key={i}
            onClick={() => navigate(option.path)}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: option.delay }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="cursor-pointer bg-white shadow-lg rounded-2xl border border-gray-100 p-6 
                       hover:shadow-xl transition transform"
          >
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 bg-gradient-to-r ${option.bg}`}
            >
              <option.icon className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {option.title}
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">{option.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
