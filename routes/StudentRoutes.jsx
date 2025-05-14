import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ComingSoon from "../pages/ComingSoon";
import SplashScreen from "../pages/SplashScreen";
import StudentLayout from "../layouts/StudentLayout";
import StudentProfile from "../pages/students/StudentProfile";
import SelectSchool from "../pages/students/SelectSchool";
import Apply from "../pages/students/Apply";
import Admission from "../pages/students/Admission";
import ResultTemplate from "../components/student/ResultTemplate";
import StudentDashboard from "../pages/students/SudentDashboard";
import Results from "../pages/students/Results";
import PageNotFound from "../pages/PageNotFound";
import Result from "../pages/students/Result";

const StudentRoutes = (
  <Route
    path="/student"
    element={
      <SplashScreen Element={<Authenticator Element={<StudentLayout />} />} />
    }
  >
    <Route path="results" element={<Results />} />
    <Route index element={<StudentDashboard />} />
    <Route path="dashboard" element={<StudentDashboard />} />
    <Route path="result/:id" element={<Result />} />
    <Route path="admission" element={<Admission />} />
    <Route path="apply/:id" element={<Apply />} />
    <Route path="select-school" element={<SelectSchool />} />
    <Route path="profile" element={<StudentProfile />} />
    <Route path="comingsoon" element={<ComingSoon />} />
      <Route path="*" element={<PageNotFound />} />
  
  </Route>
);

export default StudentRoutes;
