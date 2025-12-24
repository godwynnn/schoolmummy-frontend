import { Route, useNavigate } from "react-router-dom";
import PageNotFound from "../../pages/PageNotFound";
import CompetitionList from "../../pages/teacher/classroom/cbt/components/CompetitionList";
import CompetitionQuestions from "../../pages/teacher/classroom/cbt/components/CompetitionQuestions";
import OrganizationManagement from "../../pages/teacher/classroom/cbt/components/OrganizationManagement";
import RegisterCompetition from "../../pages/teacher/classroom/cbt/components/RegisterCompetition";
import StartTest from "../../pages/teacher/classroom/cbt/components/StartTest";
import TestForm from "../../pages/teacher/classroom/cbt/components/TestForm";
import CreateClassTest from "../../pages/teacher/classroom/cbt/CreateClassTest";
import CreateCompetitionTest from "../../pages/teacher/classroom/cbt/CreateCompetitionTest";
import CreateTestPage from "../../pages/teacher/classroom/cbt/CreateTestPage";
import CreatorTestDetails from "../../pages/teacher/classroom/cbt/CreatorTestDetails";
import PreviewTest from "../../pages/teacher/classroom/cbt/PreviewTest";
import ManageTests from "../../pages/teacher/classroom/cbt/teacher/ManageTests";

// ✅ Inline wrapper so navigation works inside routes
function TestFormWithNav() {
  const navigate = useNavigate();
  return (
    <TestForm
      onSaved={() => navigate("/cbt")}
      onCancel={() => navigate("/cbt")}
    />
  );
}

export default (
  <Route>
    <Route path="tests" element={<ManageTests />} />
    <Route path="test">
      <Route path=":id" element={<CreatorTestDetails />} />
      {/* Preview Created test */}
      <Route path="preview/:id" element={<PreviewTest />} />

      {/* ✅ New Create Pages */}
      <Route path="create" element={<CreateTestPage />} />
      <Route path="create-class-test" element={<CreateClassTest />} />
      <Route path="create/competition" element={<CreateCompetitionTest />} />

      {/* ✅ Organization and Management */}
      <Route path="organizations" element={<OrganizationManagement />} />

      {/* ✅ Test and Competition Entry */}
      <Route path="start/:id" element={<StartTest />} />
      <Route path="register/:id" element={<RegisterCompetition />} />

      {/* ✅ Competitions */}
      <Route path="competitions" element={<CompetitionList />} />
      <Route
        path="competition/:id/questions"
        element={<CompetitionQuestions />}
      />
    </Route>

    {/* ✅ 404 Fallback */}
    <Route path="*" element={<PageNotFound />} />
  </Route>
);
