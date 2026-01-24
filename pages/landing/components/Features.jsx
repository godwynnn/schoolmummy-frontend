// components/Features.js
import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  KeyRound,
  CalendarCheck,
  ClipboardCheck,
  Gamepad2,
  Briefcase,
  Users,
  Brain,
  Video,
  TrophyIcon,
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <FileText className="w-8 h-8 text-teal-400 mb-4" />,
      title: "Student Score & Report Uploads",
      desc: "Teachers can upload scores and generate student reports effortlessly.",
      tag: "Free",
    },
    {
      icon: <TrophyIcon className="w-8 h-8 text-teal-400 mb-4" />,
      title: "Competitions",
      desc: "Host competitions easily with auto-grading",
      tag: "Free",
    },
    {
      icon: <KeyRound className="w-8 h-8 text-teal-400 mb-4" />,
      title: "Download Reports",
      desc: "Parents and students securely access reports.",
      tag: "Free",
    },
    {
      icon: <CalendarCheck className="w-8 h-8 text-teal-400 mb-4" />,
      title: "Attendance Management",
      desc: "Track daily student attendance with real-time reports for administrators.",
    },
    {
      icon: <ClipboardCheck className="w-8 h-8 text-teal-400 mb-4" />,
      title: "Computer-Based Tests (Auto-Marking)",
      desc: "Conduct online assessments with instant automated grading.",
    },
    {
      icon: <Gamepad2 className="w-8 h-8 text-teal-400 mb-4" />,
      title: "Educational Games",
      desc: "Fun and interactive games that make learning engaging for students.",
      tag: "Free",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-teal-400 mb-4" />,
      title: "Job Market for Teachers",
      desc: "Schools can post job openings and connect with qualified teachers.",
    },
    {
      icon: <Users className="w-8 h-8 text-teal-400 mb-4" />,
      title: "Community for Sharing Ideas",
      desc: "A social space for teachers, students, and parents to share educational thoughts.",
      tag: "Free",
    },
    {
      icon: <Brain className="w-8 h-8 text-teal-400 mb-4" />,
      title: "AI Assistance",
      desc: "Get smart AI-powered support for learning, assignments, and school management.",
      tag: "Free",
    },
    {
      icon: <Video className="w-8 h-8 text-teal-400 mb-4" />,
      title: "E-Classroom",
      desc: "Host virtual classes, share materials, and interact live with students online.",
    },
  ];
  return (
    <section
      id="features"
      className="py-20 bg-gradient-to-b from-white to-teal-900 px-6 lg:px-20"
    >
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-teal-900">Key Features</h2>
        <p className="text-gray-400 mt-2">
          Everything your school needs in one elegant platform.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            className="relative bg-gray-800 p-8 rounded-2xl shadow-lg hover:scale-105 hover:shadow-teal-500/40 transition-transform duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            {feature.tag && (
              <span
                className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded ${
                  feature.tag === "Free"
                    ? "bg-green-500 text-black"
                    : "bg-purple-500 text-white"
                }`}
              >
                {feature.tag}
              </span>
            )}
            {feature.icon}
            <h3 className="text-lg font-semibold text-teal-300 mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-300 text-sm">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
