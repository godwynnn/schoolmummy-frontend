import React from "react";
import { 
  Book, 
  Users, 
  BarChart3, 
  ClipboardList, 
  Award, 
  Layers, 
  Clock, 
  FileText,
  Target,
  Trophy,
  PenTool,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import ClickableCard from "../../components/ClickableCard";
import OverviewCard from "../../components/OverviewCard";

export default function CbtHome() {
  const navigate = useNavigate();

  const recentActivities = [
    { type: "test", id: 1, title: "Mathematics Test started", date: "Oct 1, 2025" },
    { type: "competition", id: 2, title: "Registered for Science Fair", date: "Sept 29, 2025" },
    { type: "test", id: 3, title: "English Comprehension completed", date: "Sept 28, 2025" },
    { type: "competition", id: 5, title: "Joined Debate Competition", date: "Sept 27, 2025" },
  ];

  const statsCards = [
    { icon: Book, title: "Total Tests", desc: 12, link: "/cbt/tests" },
    { icon: Users, title: "Participants", desc: 245, link: "/cbt/participants" },
    { icon: Clock, title: "Upcoming", desc: 5, link: "/cbt/tests?filter=upcoming" },
    { icon: Award, title: "Competitions", desc: 8, link: "/cbt/competitions" },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-teal-700">CBT Dashboard</h1>
        <p className="text-gray-600">Manage and take tests with ease</p>
      </div>

      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-bold text-gray-800">CBT</h1>
        <button
          onClick={() => navigate("/cbt/create")}
          className="px-5 py-2 rounded-xl bg-gradient-to-r from-teal-400 to-teal-600 
                     text-white font-semibold shadow hover:from-teal-500 hover:to-teal-700 
                     transition-all"
        >
          + Create Test
        </button>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {statsCards.map((stat, i) => (
          <OverviewCard
            key={i}
            title={stat.title}
            Icon={stat.icon}
            number={stat.desc}
            onClick={() => navigate(stat.link)}
          />
        ))}
      </div>

      {/* My Tests Section */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-teal-700">My Tests</h2>
          <button onClick={() => navigate("/cbt/tests")} className="text-teal-600 hover:underline">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: 1, title: "Mathematics Test", subject: "Math", term: "1st Term", date: "Oct 5, 2025", icon: ClipboardList },
            { id: 2, title: "English Comprehension", subject: "English", term: "2nd Term", date: "Oct 7, 2025", icon: FileText },
            { id: 3, title: "Physics Quiz", subject: "Physics", term: "2nd Term", date: "Oct 10, 2025", icon: Target },
            { id: 4, title: "Chemistry Test", subject: "Chemistry", term: "2nd Term", date: "Oct 12, 2025", icon: Layers },
            { id: 5, title: "Biology Quiz", subject: "Biology", term: "3rd Term", date: "Oct 15, 2025", icon: PenTool },
            { id: 6, title: "Government Exam", subject: "Government", term: "3rd Term", date: "Oct 20, 2025", icon: BarChart3 },
          ].map((test, i) => (
            <div
              key={i}
              onClick={() => navigate(`/cbt/test/${test.id}`)}
              className="cursor-pointer bg-white shadow-md rounded-2xl p-5 border border-teal-100 hover:shadow-lg hover:bg-teal-50 transition"
            >
              <div className="flex items-center space-x-3 mb-3">
                <test.icon className="w-8 h-8 text-teal-500" />
                <h3 className="text-lg font-semibold text-teal-700">{test.title}</h3>
              </div>
              <p className="text-gray-600"><strong>Subject:</strong> {test.subject}</p>
              <p className="text-gray-600"><strong>Term:</strong> {test.term}</p>
              <p className="text-gray-600"><strong>Date:</strong> {test.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Competitions I Joined Section */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-teal-700">Competitions I Joined</h2>
          <button onClick={() => navigate("/cbt/competitions")} className="text-teal-600 hover:underline">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: 1, title: "Math Olympiad", date: "Nov 1, 2025", icon: Trophy },
            { id: 2, title: "Science Fair", date: "Nov 15, 2025", icon: Award },
            { id: 3, title: "Essay Writing", date: "Dec 2, 2025", icon: PenTool },
            { id: 4, title: "Coding Hackathon", date: "Dec 10, 2025", icon: Target },
            { id: 5, title: "Debate Competition", date: "Dec 18, 2025", icon: Users },
          ].map((comp, i) => (
            <div
              key={i}
              onClick={() => navigate(`/cbt/register/${comp.id}`)}
              className="cursor-pointer bg-white shadow-md rounded-2xl p-5 border border-teal-100 hover:shadow-lg hover:bg-teal-50 transition"
            >
              <div className="flex items-center space-x-3 mb-3">
                <comp.icon className="w-8 h-8 text-teal-500" />
                <h3 className="text-lg font-semibold text-teal-700">{comp.title}</h3>
              </div>
              <p className="text-gray-600"><strong>Date:</strong> {comp.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activities */}
      <div>
        <h2 className="text-2xl font-semibold text-teal-700 mb-4">Recent Activities</h2>
        <div className="space-y-4">
          {recentActivities.map((activity, i) => {
            const link =
              activity.type === "competition"
                ? `/cbt/register/${activity.id}`
                : `/cbt/start/${activity.id}`;
            const Icon = activity.type === "competition" ? Trophy : Book;

            return (
              <div
                key={i}
                onClick={() => navigate(link)}
                className="cursor-pointer bg-white p-4 rounded-xl shadow hover:bg-teal-50 transition flex items-center space-x-3"
              >
                <Icon className="w-6 h-6 text-teal-500" />
                <div>
                  <p className="text-gray-700 font-medium">{activity.title}</p>
                  <p className="text-gray-500 text-sm">{activity.date}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
