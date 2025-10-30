import React from "react";
import { Route, useNavigate } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import CBTWrapper from "../layouts/CBTWrapper";
import CbtHome from "../pages/cbt/CBTHome";
import PageNotFound from "../pages/PageNotFound";
import TestForm from "../pages/cbt/components/TestForm";
import TestList from "../pages/cbt/components/TestList";
import StartTest from "../pages/cbt/components/StartTest";
import RegisterCompetition from "../pages/cbt/components/RegisterCompetition";
import OrganizationManagement from "../pages/cbt/components/OrganizationManagement";
import CreatorTestDetails from "../pages/cbt/CreatorTestDetails";
import CompetitionQuestions from "../pages/cbt/components/CompetitionQuestions";
import CompetitionsList from "../pages/cbt/components/CompetitionList";
import CreateTestPage from "../pages/cbt/CreateTestPage";
import CreateClassTest from "../pages/cbt/CreateClassTest";
import CreateCompetitionTest from "../pages/cbt/CreateCompetitionTest";
import PreviewTest from "../pages/cbt/PreviewTest";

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
