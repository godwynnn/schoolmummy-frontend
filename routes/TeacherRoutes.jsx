import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import TeacherLayoutWrapper from "../layouts/TeacherLayoutWrapper";
import Schools from "../pages/teacher/Schools";
import ChoosePlan from "../pages/teacher/ChoosePlan";
import School from "../pages/teacher/School";
import Student from "../pages/teacher/Student";
import Campus from "../pages/teacher/campus";
import EditCampus from "../pages/teacher/EditCampus";
import AddStudent from "../pages/teacher/AddStudent";
import EditStudent from "../pages/teacher/EditStudent";
import TeacherProfile from "../pages/teacher/TeacherProfile";
import ComingSoon from "../pages/ComingSoon";
import EditProfile from "../pages/profile/EditProfile";
import Dashboard from "../pages/teacher/Dashboard";
import Billing from "../pages/Billing";
import JoinSchool from "../pages/teacher/JoinSchool";
import AssignClass from "../pages/admin/AssignClass";
import Class from "../pages/teacher/Class";
import SplashScreen from "../pages/SplashScreen";
import PageNotFound from "../pages/PageNotFound";
import Teacher from "../pages/teacher/Teacher";
import JoinRequest from "../pages/teacher/JoinRequest";
import Attendance from "../pages/teacher/Attendance";
import StudentReport from "../pages/teacher/StudentReport";

const TeacherRoutes =
  <Route
    path="/teacher"
    element={ <SplashScreen Element = {<Authenticator Element={<TeacherLayoutWrapper />} />} />}
  >
    <Route index element={<Dashboard />} />
    <Route path="dashboard" element={<Dashboard />} />
    <Route path="schools" element={<Schools />} />
    <Route path="profile/billing" element={<Billing />} />
    <Route path="choose-plan" element={<ChoosePlan />} />
    <Route path="attendance" element={<Attendance />} />
    <Route path="join-request/:id" element={<JoinRequest />} />

    {/* <Route path="set-plan/:name" element={<School />} /> */}
    <Route path="school/:id" element={<School />} />
    <Route path="student/report/:cid/:id" element={<StudentReport />} />
    <Route path="class/:spid/:cpid/:cid" element={<Class />} />
    <Route path="join-school/" element={<JoinSchool />} />
    <Route path="student/profile/:cid/:id" element={<Student />} />
    <Route path="teacher/profile/:id" element={<Teacher />} />
    {/* <Route path="teacher/profile/:sid/:id" element={<Teacher />} /> */}
    <Route path="campus/:sid/:cid" element={<Campus />} />
    <Route path="campus/edit/:sid/:cid" element={<EditCampus />} />
    <Route path="assign/class/:tid" element={<AssignClass />} />
    <Route path="add-student/:sid/:cid" element={<AddStudent />} />
    <Route path="student/profile/edit/:id" element={<EditStudent />} />
    <Route path="profile" element={<TeacherProfile />} />
    <Route path="edit-profile" element={<EditProfile />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />

  </Route>


export default TeacherRoutes;
