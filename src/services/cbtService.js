// ---------------- TESTS ----------------
export async function getTests() {
  return [
    {
      _id: "1",
      title: "Math Test",
      className: "SS1",
      subject: "Mathematics",
      testType: "Exam",
      startAt: new Date(),
    },
    {
      _id: "2",
      title: "English Midterm",
      className: "SS2",
      subject: "English",
      testType: "Midterm",
      startAt: new Date(),
    },
  ];
}

export async function getTest(id) {
  return {
    _id: id,
    title: "Math Test",
    className: "SS1",
    subject: "Mathematics",
    testType: "Exam",
    startAt: new Date(),
  };
}

export async function createTest(payload) {
  console.log("Created test:", payload);
  return { _id: Date.now().toString(), ...payload };
}

export async function updateTest(id, payload) {
  console.log("Updated test:", id, payload);
  return { _id: id, ...payload };
}

export async function deleteTest(id) {
  console.log("Deleted test:", id);
  return { success: true };
}

// ---------------- TEST QUESTIONS ----------------
export async function getQuestions(testId) {
  return [
    {
      _id: "q1",
      title: "What is 2+2?",
      options: [
        { text: "3", is_correct: false },
        { text: "4", is_correct: true },
      ],
    },
  ];
}

export async function createQuestion(testId, payload) {
  console.log("Created question for test:", testId, payload);
  return { _id: Date.now().toString(), ...payload };
}

export async function updateQuestion(testId, qId, payload) {
  console.log("Updated question:", qId, "in test:", testId, payload);
  return { _id: qId, ...payload };
}

export async function deleteQuestion(testId, qId) {
  console.log("Deleted question:", qId, "from test:", testId);
  return { success: true };
}

// ---------------- COMPETITIONS ----------------
export async function getCompetitions() {
  return [
    {
      _id: "c1",
      title: "Math Olympiad",
      organizerType: "me",
      competitionDate: new Date(),
      applicationDeadline: new Date(),
    },
  ];
}

export async function getCompetition(id) {
  return {
    _id: id,
    title: "Math Olympiad",
    organizerType: "me",
    competitionDate: new Date(),
    applicationDeadline: new Date(),
  };
}

export async function createCompetition(payload) {
  console.log("Created competition:", payload);
  return { _id: Date.now().toString(), ...payload };
}

export async function updateCompetition(id, payload) {
  console.log("Updated competition:", id, payload);
  return { _id: id, ...payload };
}

export async function deleteCompetition(id) {
  console.log("Deleted competition:", id);
  return { success: true };
}

// ---------------- COMPETITION QUESTIONS ----------------
export async function getCompetitionQuestions(compId) {
  return [
    {
      _id: "cq1",
      title: "What is 5+5?",
      options: [
        { text: "10", is_correct: true },
        { text: "11", is_correct: false },
      ],
    },
  ];
}

export async function createCompetitionQuestion(compId, payload) {
  console.log("Created question for competition:", compId, payload);
  return { _id: Date.now().toString(), ...payload };
}

export async function deleteCompetitionQuestion(compId, qId) {
  console.log("Deleted question:", qId, "from competition:", compId);
  return { success: true };
}

// ---------------- PARTICIPANTS ----------------
export async function getCompetitionParticipants(compId) {
  return [
    { _id: "p1", firstName: "John", lastName: "Doe", avatar: "" },
    { _id: "p2", firstName: "Mary", lastName: "Smith", avatar: "" },
  ];
}

export async function addParticipant(compId, payload) {
  console.log("Added participant to competition:", compId, payload);
  return { _id: Date.now().toString(), ...payload };
}

// ---------------- AI GENERATION (Mock) ----------------
export async function generateQuestionsAI({ description, numberOfQuestions, optionsPerQuestion }) {
  console.log("AI generating questions:", description, numberOfQuestions, optionsPerQuestion);
  // Generate mock questions
  const questions = Array.from({ length: numberOfQuestions }).map((_, i) => ({
    title: `AI Question ${i + 1}`,
    options: Array.from({ length: optionsPerQuestion }).map((_, j) => ({
      text: `Option ${j + 1}`,
      is_correct: j === 0, // mark first option correct
    })),
  }));
  return { questions };
}
