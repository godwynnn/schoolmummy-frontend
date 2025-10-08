// ✅ src/services/competitionService.js

/**
 * Mock service for fetching competitions and their questions.
 * Simulates real API latency and structure.
 */

export const fetchCompetitions = async () => {
  // Simulate a small delay for loading animation
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // ✅ Mock competition data (includes a demo CBT)
  return [
    {
      id: 1,
      title: "Math Olympiad",
      description:
        "A nationwide mathematics competition that challenges your logical and analytical skills.",
      date: "Nov 1, 2025",
      participants: 320,
    },
    {
      id: 2,
      title: "Science Fair",
      description:
        "Showcase your scientific projects and creativity in this exciting annual fair.",
      date: "Nov 15, 2025",
      participants: 180,
    },
    {
      id: 3,
      title: "Essay Writing",
      description:
        "Express your ideas with clarity and creativity in our inter-school essay contest.",
      date: "Dec 2, 2025",
      participants: 95,
    },
    {
      id: 4,
      title: "Coding Hackathon",
      description:
        "Collaborate, code, and compete to solve real-world tech challenges in 24 hours.",
      date: "Dec 10, 2025",
      participants: 210,
    },
    {
      id: 5,
      title: "Debate Competition",
      description:
        "Engage in persuasive debates and sharpen your communication and critical thinking skills.",
      date: "Dec 18, 2025",
      participants: 130,
    },
    {
      id: 6,
      title: "Demo CBT Simulation ✅",
      description:
        "Experience the full CBT simulator with animations, timer, and scoring in real-time.",
      date: "Oct 7, 2025",
      participants: 50,
    },
  ];
};

/**
 * ✅ Fetch specific competition questions (mock data)
 * (Used in CompetitionQuestions.jsx)
 */
export const fetchCompetitionQuestions = async (competitionId) => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Mock questions by competition ID
  const mockQuestions = {
    1: [
      {
        id: 101,
        question: "What is the value of π (pi) up to two decimal places?",
        options: ["3.12", "3.14", "3.16", "3.18"],
        correctAnswer: "3.14",
        explanation: "Pi (π) approximates to 3.14159, rounded to 3.14.",
      },
      {
        id: 102,
        question: "Solve: 12 × 8 ÷ 4 = ?",
        options: ["6", "12", "24", "16"],
        correctAnswer: "24",
        explanation: "12 × 8 = 96, and 96 ÷ 4 = 24.",
      },
    ],
    2: [
      {
        id: 201,
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Mercury"],
        correctAnswer: "Mars",
        explanation: "Mars appears red due to iron oxide on its surface.",
      },
      {
        id: 202,
        question: "What is H₂O commonly known as?",
        options: ["Hydrogen", "Oxygen", "Water", "Peroxide"],
        correctAnswer: "Water",
        explanation: "H₂O is the chemical formula for water.",
      },
    ],
    3: [
      {
        id: 301,
        question: "What is the main purpose of an essay introduction?",
        options: [
          "Summarize the whole essay",
          "Grab attention and state the main idea",
          "List all sources used",
          "Provide references",
        ],
        correctAnswer: "Grab attention and state the main idea",
        explanation:
          "The introduction sets the tone and presents the essay’s main topic.",
      },
    ],
    4: [
      {
        id: 401,
        question: "Which language is most commonly used for web development?",
        options: ["Python", "JavaScript", "C++", "Swift"],
        correctAnswer: "JavaScript",
        explanation: "JavaScript powers most front-end web applications.",
      },
      {
        id: 402,
        question: "What does API stand for?",
        options: [
          "Application Programming Interface",
          "Applied Program Interaction",
          "Advanced Processing Integration",
          "Application Process Instance",
        ],
        correctAnswer: "Application Programming Interface",
        explanation:
          "API is a set of rules that allow software programs to communicate.",
      },
    ],
    5: [
      {
        id: 501,
        question: "What is the primary goal of a debate?",
        options: [
          "To argue aggressively",
          "To persuade through logical reasoning",
          "To memorize facts",
          "To avoid conflict",
        ],
        correctAnswer: "To persuade through logical reasoning",
        explanation:
          "Debating focuses on logical persuasion rather than hostility.",
      },
    ],
    6: [
      {
        id: 601,
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Rome"],
        correctAnswer: "Paris",
        explanation: "Paris is the capital and most populous city of France.",
      },
      {
        id: 602,
        question: "Solve: 12 × 8 = ?",
        options: ["80", "88", "96", "108"],
        correctAnswer: "96",
        explanation: "12 multiplied by 8 equals 96.",
      },
      {
        id: 603,
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        correctAnswer: "Mars",
        explanation: "Mars is called the Red Planet due to its reddish appearance.",
      },
      {
        id: 604,
        question: "Who wrote 'Romeo and Juliet'?",
        options: [
          "Charles Dickens",
          "William Shakespeare",
          "Tolstoy",
          "Chinua Achebe",
        ],
        correctAnswer: "William Shakespeare",
        explanation:
          "Shakespeare wrote 'Romeo and Juliet' in the late 16th century.",
      },
    ],
  };

  return mockQuestions[competitionId] || [];
};
