import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Loader2, Trophy, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchCompetitions } from "../../../../../src/services/competitionService";

const CompetitionList = () => {
  const [competitions, setCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchCompetitions();
        setCompetitions(data);
      } catch (err) {
        console.error("Failed to fetch competitions:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-sky-700">Competitions</h1>
          <p className="text-gray-600 text-sm sm:text-base">
            View and join all available competitions
          </p>
        </div>

        <button
          onClick={() => navigate("/cbt")}
          className="mt-4 sm:mt-0 px-5 py-2 bg-sky-600 text-white rounded-xl shadow hover:bg-sky-700 transition-all"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-10 h-10 text-sky-600 animate-spin" />
        </div>
      ) : competitions.length === 0 ? (
        <div className="text-center text-gray-500 py-20">
          <Trophy className="w-12 h-12 mx-auto text-gray-400 mb-3" />
          <p>No competitions found.</p>
        </div>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {competitions.map((comp, i) => (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() =>
                  navigate(`/cbt/competition/${comp.id}/questions`)
                }
                className="cursor-pointer bg-white rounded-2xl shadow-md border border-sky-100 
                           hover:shadow-lg hover:bg-sky-50 transition-all duration-300 p-5 
                           flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center mb-3">
                    <Trophy className="w-8 h-8 text-sky-500 mr-3" />
                    <h3 className="text-lg font-semibold text-sky-700">
                      {comp.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {comp.description}
                  </p>

                  <div className="flex items-center justify-between text-gray-500 text-sm">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {comp.date}
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {comp.participants}
                    </span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/cbt/competition/${comp.id}/questions`);
                  }}
                  className="mt-4 px-4 py-2 bg-gradient-to-r from-sky-500 to-sky-600 text-white 
                             rounded-xl text-sm font-semibold shadow hover:from-sky-600 
                             hover:to-sky-700 transition-all"
                >
                  View Questions →
                </button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default CompetitionList;
