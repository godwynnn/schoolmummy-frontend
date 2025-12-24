// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import RegisterCompetition from "../pages/business/cbt/components/RegisterCompetition";
import AssignmentSubmissions from "../pages/classroom/assignment/teacher/AssignmentSubmissions";
import StartTest from "../pages/classroom/cbt/components/StartTest";
import TestList from "../pages/classroom/cbt/components/TestList";
import CreatorTestDetails from "../pages/classroom/cbt/CreatorTestDetails";
import PreviewTest from "../pages/classroom/cbt/PreviewTest";
import PageNotFound from "../pages/PageNotFound";
import Study from "../pages/students/classroom/lesson/student/Study";
// import { createTest } from "../src/services/cbtService";
import CompetitionList from "../pages/classroom/cbt/components/CompetitionList";
import CompetitionQuestions from "../pages/classroom/cbt/components/CompetitionQuestions";
import StudentAssignmentDetails from "../pages/students/classroom/assignment/StudentAssignmentDetails";
import StudentAssignmentsList from "../pages/students/classroom/assignment/StudentAssignmentsList";

export default (
  <Route>
    <Route path="study" element={<Study />} />
    <Route path="assignments" element={<StudentAssignmentsList />} />
    <Route path="tests">
      <Route index element={<TestList />} />
      <Route path=":id">
        <Route path="detail" element={<CreatorTestDetails />} />
        <Route path="questions" element={<CompetitionQuestions />} />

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
