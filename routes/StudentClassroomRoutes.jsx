// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import RegisterCompetition from "../pages/business/cbt/components/RegisterCompetition";
import PageNotFound from "../pages/PageNotFound";
import Study from "../pages/students/classroom/lesson/Study";
import AssignmentSubmissions from "../pages/teacher/classroom/assignment/teacher/AssignmentSubmissions";
import StartTest from "../pages/teacher/classroom/cbt/components/StartTest";
import TestList from "../pages/students/cbt/components/TestList";
import CreatorTestDetails from "../pages/teacher/classroom/cbt/CreatorTestDetails";
import PreviewTest from "../pages/teacher/classroom/cbt/PreviewTest";
// import { createTest } from "../src/services/cbtService";
import StudentAssignmentDetails from "../pages/students/classroom/assignment/StudentAssignmentDetails";
import StudentAssignmentsList from "../pages/students/classroom/assignment/StudentAssignmentsList";
import CompetitionList from "../pages/students/cbt/components/CompetitionList";
import TestQuestions from "../pages/students/cbt/components/TestQuestions";
import Test from "../pages/students/classroom/Test";


export default (
  <Route>
    <Route path="study" element={<Study />} />
    <Route path="assignments" element={<StudentAssignmentsList />} />
    <Route path="tests">
      <Route index element={<TestList />} />
      <Route path=":id">
        <Route index element={<Test />} />
        <Route path="detail" element={<CreatorTestDetails />} />
        <Route path="questions" element={<TestQuestions />} />

        <Route path="preview" element={<PreviewTest />} />

        <Route path="start" element={<StartTest />} />
      </Route>
    </Route>

    <Route
      path=":slid/assignment/:asid"
      element={<StudentAssignmentDetails />}
    />
    <Route path="register/:id" element={<RegisterCompetition />} />

    {/* ✅ Competitions */}
    <Route path="competitions" element={<CompetitionList />} />

    {/* ✅ 404 Fallback */}
    <Route path="*" element={<PageNotFound />} />

    <Route
      path="assignment/:asid/submissions/:stid"
      element={<AssignmentSubmissions />}
    />
  </Route>
);
