import { BarChart2, BookOpen, CheckCircle, ClipboardList } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: <BookOpen size={24} />,
      title: "Physics 101: Motion",
      type: "LESSON",
      description: "Introduction to kinematics and basic laws of motion.",
      progress: 75,
      color: "blue",
    },
    {
      icon: <ClipboardList size={24} />,
      title: "Mid-term Assessment",
      type: "QUIZ",
      description: "Comprehensive test covering chapters 1-5.",
      progress: 88,
      color: "green",
    },
    {
      icon: <BarChart2 size={24} />,
      title: "Student Analytics",
      description: "Track performance over time.",
      chart: [40, 60, 55, 80, 92],
      color: "purple",
      fullWidth: true,
    },
  ];

  const colorClasses = {
    blue: "blue",
    green: "green",
    purple: "purple",
  };

  return (
    <section
      className="py-20 bg-background-light dark:bg-background-dark"
      id="features"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Text Side */}
          <div className="md:w-1/3 flex flex-col gap-6 sticky top-32">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Modern Learning Experience
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              Empower your classrooms with integrated LMS tools. From lesson
              planning to real-time grading, SchoolMummy keeps everyone in sync.
            </p>
            <ul className="flex flex-col gap-4 mt-4">
              <li className="flex items-start gap-3">
                <CheckCircle size={18} className="text-primary mt-1" />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Interactive Content
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Support for video, quizzes, and documents.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle size={18} className="text-primary mt-1" />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Instant Feedback
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Automated grading for objective assessments.
                  </p>
                </div>
              </li>
            </ul>
            <a
              className="text-primary font-bold inline-flex items-center gap-1 hover:gap-2 transition-all mt-2"
              href="#"
            >
              Explore LMS Features
            </a>
          </div>

          {/* Cards Side */}
          <div className="md:w-2/3 grid gap-6 sm:grid-cols-2">
            {features.map((f, idx) => (
              <div
                key={idx}
                className={`bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow ${
                  f.fullWidth ? "sm:col-span-2" : ""
                }`}
              >
                {f.chart ? (
                  <>
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`p-3 rounded-lg text-${colorClasses[f.color]}-600 dark:text-${colorClasses[f.color]}-400 bg-${colorClasses[f.color]}-50 dark:bg-${colorClasses[f.color]}-900/20 transition-colors`}
                      >
                        {f.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {f.title}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {f.description}
                        </p>
                      </div>
                    </div>
                    <div className="h-24 flex items-end justify-between gap-2 px-2">
                      {f.chart.map((val, i) => (
                        <div
                          key={i}
                          className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-md h-[40%] hover:bg-primary/50 transition-colors cursor-pointer relative group/bar"
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity">
                            {val}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between items-start mb-4">
                      <div
                        className={`p-3 rounded-lg text-${colorClasses[f.color]}-600 dark:text-${colorClasses[f.color]}-400 bg-${colorClasses[f.color]}-50 dark:bg-${colorClasses[f.color]}-900/20 transition-colors`}
                      >
                        {f.icon}
                      </div>
                      <span className="text-xs font-mono text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">
                        {f.type}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {f.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                      {f.description}
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span>Completion</span>
                        <span>{f.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${f.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
