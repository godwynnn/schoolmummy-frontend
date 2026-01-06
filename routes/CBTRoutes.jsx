import { Route, useNavigate } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import CBTWrapper from "../layouts/CBTWrapper";
import PageNotFound from "../pages/PageNotFound";
import CbtHome from "../pages/sms/cbt/CBTHome";
import CompetitionsList from "../pages/sms/cbt/components/CompetitionList";
import CompetitionQuestions from "../pages/sms/cbt/components/CompetitionQuestions";
import OrganizationManagement from "../pages/sms/cbt/components/OrganizationManagement";
import RegisterCompetition from "../pages/sms/cbt/components/RegisterCompetition";
import StartTest from "../pages/sms/cbt/components/StartTest";
import TestForm from "../pages/sms/cbt/components/TestForm";
import TestList from "../pages/sms/cbt/components/TestList";
import CreateClassTest from "../pages/sms/cbt/CreateClassTest";
import CreateCompetitionTest from "../pages/sms/cbt/CreateCompetitionTest";
import CreateTestPage from "../pages/sms/cbt/CreateTestPage";
import CreatorTestDetails from "../pages/sms/cbt/CreatorTestDetails";
import PreviewTest from "../pages/sms/cbt/PreviewTest";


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
  <Route path="/cbt" element={<Authenticator element={<CBTWrapper />} />}>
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
