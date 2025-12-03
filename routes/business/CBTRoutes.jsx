import { Route, useNavigate } from "react-router-dom";
import CbtHome from "../../pages/classroom/cbt/CBTHome";
import CompetitionsList from "../../pages/classroom/cbt/components/CompetitionList";
import CompetitionQuestions from "../../pages/classroom/cbt/components/CompetitionQuestions";
import OrganizationManagement from "../../pages/classroom/cbt/components/OrganizationManagement";
import RegisterCompetition from "../../pages/classroom/cbt/components/RegisterCompetition";
import StartTest from "../../pages/classroom/cbt/components/StartTest";
import TestForm from "../../pages/classroom/cbt/components/TestForm";
import TestList from "../../pages/classroom/cbt/components/TestList";
import CreateClassTest from "../../pages/classroom/cbt/CreateClassTest";
import CreateCompetitionTest from "../../pages/classroom/cbt/CreateCompetitionTest";
import CreateTestPage from "../../pages/classroom/cbt/CreateTestPage";
import CreatorTestDetails from "../../pages/classroom/cbt/CreatorTestDetails";
import PreviewTest from "../../pages/classroom/cbt/PreviewTest";
import PageNotFound from "../../pages/PageNotFound";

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

const CBTRoutes = (
  <Route path="cbt">
    {/* ✅ Default Home Page */}
    <Route index element={<CbtHome />} />

    {/* ✅ Create and Manage Tests */}
    <Route path="create" element={<TestFormWithNav />} />
    <Route path="tests" element={<TestList />} />
    <Route path="test/:id" element={<CreatorTestDetails />} />
    {/* Preview Created test */}
    <Route path="test/preview/:id"  element={<PreviewTest />}/>

    {/* ✅ New Create Pages */}
    <Route path="create-test" element={<CreateTestPage />} />
    <Route path="create-class-test" element={<CreateClassTest />} />
    <Route path="create/competition" element={<CreateCompetitionTest />} />

    

    {/* ✅ Organization and Management */}
    <Route path="organizations" element={<OrganizationManagement />} />

    {/* ✅ Test and Competition Entry */}
    <Route path="start/:id" element={<StartTest />} />
    <Route path="register/:id" element={<RegisterCompetition />} />

    {/* ✅ Competitions */}
    <Route path="competitions" element={<CompetitionsList />} />
    <Route path="competition/:id/questions" element={<CompetitionQuestions />} />

    {/* ✅ 404 Fallback */}
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default CBTRoutes;
