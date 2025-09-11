import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import TeacherLayoutWrapper from "../layouts/TeacherLayoutWrapper";
import Schools from "../pages/teacher/Schools";
import School from "../pages/teacher/School";
import Student from "../pages/teacher/Student";
import Campus from "../pages/teacher/campus";
import EditCampus from "../pages/teacher/EditCampus";
import AddStudent from "../pages/teacher/AddStudent";
import EditStudent from "../pages/teacher/EditStudent";
import TeacherProfile from "../pages/teacher/TeacherProfile";
import ComingSoon from "../pages/ComingSoon";
import Dashboard from "../pages/teacher/Dashboard";
import JoinSchool from "../pages/teacher/JoinSchool";
import Class from "../pages/teacher/Class";
import PageNotFound from "../pages/PageNotFound";
import Teacher from "../pages/teacher/Teacher";
import JoinRequest from "../pages/teacher/JoinRequest";
import Attendance from "../pages/teacher/Attendance";
import StudentReport from "../pages/teacher/StudentReport";
import SchoolInvitation from "../pages/teacher/schoolInvitation";
import ForYou from "../pages/teacher/ForYou";
import AssignClass from "../pages/teacher/AssignClass";
import AssignSubject from "../pages/teacher/AssignSubject";
import Job from "../pages/teacher/Job";
import EditProfessionalProfile from "../pages/teacher/EditProfessionalProfile";
import SetCampusLocation from "../pages/teacher/SetCampusLocation";
import ReportPins from "../components/admin/ReportPins";
import CampusSettings from "../components/teacher/CampusSettings";
import CampusAttendance from "../pages/teacher/CampusAttendance";
import Classrooms from "../pages/teacher/classroom/Classrooms";
import TeacherClassRoomLayout from "../layouts/TeacherClassRoomLayout";
import Chat from "../pages/teacher/Chat";
import Classroom from "../pages/teacher/classroom/Classroom";
import TeacherAssignmentsList from "../pages/teacher/classroom/TeacherAssignmentsList";
import CreateAssignment from "../pages/teacher/classroom/CreateAssignment";
import EditAssignment from "../pages/teacher/classroom/EditAssignment";
import TeacherAssignmentDetails from "../pages/teacher/classroom/TeacherAssignmentDetails";
import AssignmentSubmissions from "../pages/teacher/classroom/AssignmentSubmissions";

const TeacherRoutes = (
  <>
  <Route
    path="/sms/teacher"
    element={<Authenticator element={<TeacherLayoutWrapper />} />}
  >
    <Route index element={<Dashboard />} />
    <Route path="dashboard" element={<Dashboard />} />
    <Route path="schools" element={<Schools />} />
    <Route path="attendance" element={<Attendance />} />
    <Route path="join-request/:id" element={<JoinRequest />} />
    <Route path="add-student/:sid/:cid" element={<AddStudent />} />
    <Route path="school/:id" element={<School />} />
    <Route path="for-you" element={<ForYou />} />
    <Route path="student/report/:scid/:stid/:rid" element={<StudentReport />} />
    <Route path="class/:spid/:cpid/:cid" element={<Class />} />
    <Route path="join-school/" element={<JoinSchool />} />
    <Route path="student/profile/:caid/:stid" element={<Student />} />
    <Route path="view/teacher/:cid/:id" element={<Teacher />} />
    <Route path="campus/:sid/:cid" element={<Campus />} />
    <Route path="campus/tools/pins/:sid/:cid" element={<ReportPins />} />
    <Route path="campus/tools/settings/:sid/:cid" element={<CampusSettings />} />
    <Route path="campus/tools/attendance/:sid/:cid" element={<CampusAttendance />} />
    <Route
      path="campus/set-location/:sid/:cid"
      element={<SetCampusLocation />}
    />
    <Route path="campus/edit/:sid/:cid" element={<EditCampus />} />
    <Route path="assign/class/:cid/:tid" element={<AssignClass />} />
    <Route path="assign/subject/:cid/:tid" element={<AssignSubject />} />
    <Route path="invite/:iid" element={<SchoolInvitation />} />
    <Route path="add-student/:sid/:cid" element={<AddStudent />} />
    <Route path="student/profile/edit/:scid/:stid" element={<EditStudent />} />
    <Route path="profile" element={<TeacherProfile />} />
    <Route path="profile/edit" element={<EditProfessionalProfile />} />
    <Route path="job" element={<Job />} />
   <Route path="e-classrooms" element={<Classrooms />} />
  <Route path="e-classroom/:sid/:cpid/:clid" element={<Classroom />} />
  <Route path="e-classroom/assignments/:sid/:cpid/:clid" element={<TeacherAssignmentsList />} />
  <Route path="e-classroom/assignments/create/:sid/:cpid/:clid" element={<CreateAssignment />} />
  <Route path="e-classroom/assignment/:asid" element={<TeacherAssignmentDetails />} />
  <Route path="e-classroom/assignment/edit/:sid/:cpid/:clid/:asid" element={<EditAssignment />} />
  <Route path="e-classroom/assignment/submission/:asid/:stid" element={<AssignmentSubmissions />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
  <Route
    path="sms/teacher"
    element={
      <Authenticator element={<TeacherClassRoomLayout />} />
    }
  >
   
    <Route path="e-classroom/chat/:sid/:cpid/:clid" element={<Chat />} />
    <Route path="comingsoon" element={<ComingSoon />} />
      <Route path="*" element={<PageNotFound />} />
  
  </Route>
  </>
);

export default TeacherRoutes;
