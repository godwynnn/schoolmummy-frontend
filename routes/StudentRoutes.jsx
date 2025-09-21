import React from "react";
import { Route, Routes } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ComingSoon from "../pages/ComingSoon";
import StudentLayout from "../layouts/StudentLayout";
import StudentProfile from "../pages/students/StudentProfile";
import SelectSchool from "../pages/students/SelectSchool";
import Apply from "../pages/students/Apply";
import Admission from "../pages/students/Admission";
import StudentDashboard from "../pages/students/SudentDashboard";
import Reports from "../pages/students/Reports";
import PageNotFound from "../pages/PageNotFound";
import Report from "../pages/students/Report";
import Classroom from "../pages/students/Classroom";
import ClassRoomLayout from "../layouts/StudentClassroomLayout";
import Chat from "../pages/students/Chat";
import StudentAssignmentsList from "../pages/students/classroom/StudentAssignmentsList";
import StudentAssignmentDetails from "../pages/students/classroom/StudentAssignmentDetails";

const StudentRoutes = (
  <>
    <Route
      path="/student"
      element={<Authenticator element={<StudentLayout />} />}
    >
      <Route path="reports" element={<Reports />} />
      <Route index element={<StudentDashboard />} />
      <Route path="dashboard" element={<StudentDashboard />} />
      <Route path="report/:id" element={<Report />} />
      <Route path="admission" element={<Admission />} />
      <Route path="apply/:id" element={<Apply />} />
      <Route path="select-school" element={<SelectSchool />} />
      <Route path="profile" element={<StudentProfile />} />
      <Route path="classroom" element={<Classroom />} />
      <Route path="classroom/assignments" element={<StudentAssignmentsList />} />
      <Route path="classroom/assignment/:asid" element={<StudentAssignmentDetails />} />
      <Route path="comingsoon" element={<ComingSoon />} />
      <Route path="*" element={<PageNotFound />} />
    </Route>
    <Route
      path="/student"
      element={<Authenticator element={<ClassRoomLayout />} />}
    >
      <Route path="classroom/chat" element={<Chat />} />

      <Route path="comingsoon" element={<ComingSoon />} />
      <Route path="*" element={<PageNotFound />} />
    </Route>
  </>
);

export default StudentRoutes;
