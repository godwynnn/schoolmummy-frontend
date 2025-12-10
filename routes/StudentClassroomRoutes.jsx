// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import RegisterCompetition from "../pages/business/cbt/components/RegisterCompetition";
import StartTest from "../pages/classroom/cbt/components/StartTest";
import TestList from "../pages/classroom/cbt/components/TestList";
import AssignmentSubmissions from "../pages/classroom/assignment/teacher/AssignmentSubmissions";
import CreatorTestDetails from "../pages/classroom/cbt/CreatorTestDetails";
import PreviewTest from "../pages/classroom/cbt/PreviewTest";
import Study from "../pages/classroom/lesson/student/Study2";
import PageNotFound from "../pages/PageNotFound";
// import { createTest } from "../src/services/cbtService";
import CompetitionList from "../pages/classroom/cbt/components/CompetitionList";
import CompetitionQuestions from "../pages/classroom/cbt/components/CompetitionQuestions";
import Classroom from "../pages/classroom/Classroom";
import Classrooms from "../pages/students/Classrooms";

export default (
  <Route>
    <Route path="/" element={<MainLayoutWrapper />}>
      <Route path="classrooms" element={<Classrooms />}></Route>
      <Route path="classroom">
        <Route path=":clid">
          <Route index element={<Classroom />} />
          <Route path="study" element={<Study />} />

          <Route path="tests" element={<TestList />} />

          <Route path="test/:id" element={<CreatorTestDetails />} />
          {/* Preview Created test */}
          <Route path="test/preview/:id" element={<PreviewTest />} />

          <Route path="start/:id" element={<StartTest />} />
          <Route path="register/:id" element={<RegisterCompetition />} />

          {/* ✅ Competitions */}
          <Route path="competitions" element={<CompetitionList />} />
          <Route
            path="competition/:id/questions"
            element={<CompetitionQuestions />}
          />

          {/* ✅ 404 Fallback */}
          <Route path="*" element={<PageNotFound />} />
        </Route>

        <Route
          path="assignment/:asid/submissions/:stid"
          element={<AssignmentSubmissions />}
        />
      </Route>
    </Route>
  </Route>
);
