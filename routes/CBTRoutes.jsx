import React from "react";
import { Route, useNavigate } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import CBTWrapper from "../layouts/CBTWrapper";
import CBTHome from "../pages/cbt/CBTHome";
import PageNotFound from "../pages/PageNotFound";
import TestForm from "../pages/cbt/components/TestForm";
import TestList from "../pages/cbt/components/TestList";
import StartTest from "../pages/cbt/components/StartTest";
import RegisterCompetition from "../pages/cbt/components/RegisterCompetition";
import OrganizationManagement from "../pages/cbt/components/OrganizationManagement";
import CreatorTestDetails from "../pages/cbt/CreatorTestDetails";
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
    <Route index element={<CBTHome />} />

    {/* Create Test Page */}
    <Route path="create" element={<TestFormWithNav />} />

    {/* Test List Page */}
    <Route path="tests" element={<TestList />} />
    <Route path="organizations" element={<OrganizationManagement />} />

    {/* Dummy placeholders with forms */}
    <Route path="start/:id" element={<StartTest />} />
    <Route path="register/:id" element={<RegisterCompetition />} />

    <Route path="test/:id" element={<CreatorTestDetails />} />

    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default CBTRoutes;
