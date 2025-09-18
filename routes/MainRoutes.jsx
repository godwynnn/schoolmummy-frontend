import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import Schools from "../pages/admin/Schools";
import School from "../pages/admin/School";
import JoinRequest from "../pages/admin/JoinRequest";
import EditSchool from "../pages/admin/EditSchool";
import Student from "../pages/admin/Student";
import Teacher from "../pages/admin/Teacher";
import Campus from "../pages/admin/campus";
import EditCampus from "../pages/admin/EditCampus";
import AddCampus from "../pages/admin/AddCampus";
import AddSchool from "../pages/admin/AddSchool";
import AddStudent from "../pages/admin/AddStudent";
import EditStudent from "../pages/admin/EditStudent";
import AdminProfile from "../pages/admin/AdminProfile";
import ComingSoon from "../pages/ComingSoon";
import AssignSchool from "../pages/admin/AssignSchool";
import AssignCampus from "../pages/admin/AssignCampus";
import AssignClass from "../pages/admin/AssignClass";
import MakeCampusAdmin from "../pages/admin/MakeCampusAdmin";
import AssignSubject from "../pages/admin/AssignSubject";
import UploadSchoolLogo from "../pages/admin/UploadSchoolLogo";
import UploadCampusPhoto from "../pages/admin/UploadCampusPhoto";
import SetCampusLocation from "../pages/admin/SetCampusLocation";
import PageNotFound from "../pages/PageNotFound";
import ForYou from "../pages/admin/ForYou";
import InviteTeacher from "../pages/admin/InviteTeacher";
import Jobs from "../pages/admin/Job";
import { SMS } from "../pages/admin/sms";
import Home from "../pages/admin/Home";
import StudentReport from "../pages/admin/StudentReport";
import ChangeSchoolLogo from "../pages/admin/ChangeSchoolLogo";
import CampusAttendance from "../pages/admin/CampusAttendance";
import ReportPins from "../components/admin/ReportPins";
import CampusSettings from "../pages/admin/CampusSettings";
import MainLayoutWrapper from "../layouts/MainLayoutWrapper";
import TeacherLayoutWrapper from "../layouts/TeacherLayoutWrapper";
// import Schools from "../pages/teacher/Schools";
// import School from "../pages/teacher/School";
// import Student from "../pages/teacher/Student";
// import Campus from "../pages/teacher/campus";
// // import EditCampus from "../pages/teacher/EditCampus";
// import AddStudent from "../pages/teacher/AddStudent";
// import EditStudent from "../pages/teacher/EditStudent";
import TeacherProfile from "../pages/teacher/TeacherProfile";
// import ComingSoon from "../pages/ComingSoon";
import Dashboard from "../pages/teacher/Dashboard";
import JoinSchool from "../pages/teacher/JoinSchool";
import Class from "../pages/teacher/Class";
// import PageNotFound from "../pages/PageNotFound";
// import Teacher from "../pages/teacher/Teacher";
// import JoinRequest from "../pages/teacher/JoinRequest";
import Attendance from "../pages/teacher/Attendance";
// import StudentReport from "../pages/teacher/StudentReport";
import SchoolInvitation from "../pages/teacher/schoolInvitation";
// import ForYou from "../pages/teacher/ForYou";
// import AssignClass from "../pages/teacher/AssignClass";
// import AssignSubject from "../pages/teacher/AssignSubject";
import Job from "../pages/teacher/Job";
import EditProfessionalProfile from "../pages/teacher/EditProfessionalProfile";
// import SetCampusLocation from "../pages/teacher/SetCampusLocation";
// import ReportPins from "../components/admin/ReportPins";
// import CampusSettings from "../components/teacher/CampusSettings";
// import CampusAttendance from "../pages/teacher/CampusAttendance";
import Classrooms from "../pages/teacher/classroom/Classrooms";
import TeacherClassRoomLayout from "../layouts/TeacherClassRoomLayout";
import Chat from "../pages/teacher/Chat";
import Classroom from "../pages/teacher/classroom/Classroom";
import TeacherAssignmentsList from "../pages/teacher/classroom/TeacherAssignmentsList";
import CreateAssignment from "../pages/teacher/classroom/CreateAssignment";
import EditAssignment from "../pages/teacher/classroom/EditAssignment";
import TeacherAssignmentDetails from "../pages/teacher/classroom/TeacherAssignmentDetails";
import AssignmentSubmissions from "../pages/teacher/classroom/AssignmentSubmissions";
import CompetitionComingSoon from "../pages/competition/ComingSoon";
import FeedbackForm from "../pages/FeedbackForm";

const MainRoutes = (
  <>
    <Route path="/" element={<Authenticator element={<MainLayoutWrapper />} />}>
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="feedback" element={<FeedbackForm />} />
      <Route path="for-you" element={<ForYou />} />
      <Route path="schools">
        <Route index element={<Schools />} />

        <Route index element={<SMS />} />
        {/* <Route path="schools" element={<Schools />} /> */}
        <Route path="jobs" element={<Jobs />} />
        <Route path="upload-logo/:sid" element={<UploadSchoolLogo />} />
        <Route path="change-logo/:sid" element={<ChangeSchoolLogo />} />
        <Route path="campus/upload-photo" element={<UploadCampusPhoto />} />
        <Route path=":id" element={<School />} />
        <Route path="join-request/:id" element={<JoinRequest />} />
        <Route path="edit/:id" element={<EditSchool />} />
        <Route path="student/profile/:scid/:stid" element={<Student />} />
        <Route path="teacher/profile/:id" element={<Teacher />} />
        <Route path="teacher/profile/:sid/:id" element={<Teacher />} />
        <Route path="campus/:sid/:cid" element={<Campus />} />
        <Route path="campus/edit/:sid/:cid" element={<EditCampus />} />
        <Route path="campus/tools/pins/:sid/:cid" element={<ReportPins />} />
        <Route
          path="campus/tools/settings/:sid/:cid"
          element={<CampusSettings />}
        />
        <Route
          path="campus/tools/attendance/:sid/:cid"
          element={<CampusAttendance />}
        />
        <Route
          path="campus/set-location/:sid/:cid"
          element={<SetCampusLocation />}
        />
        <Route path="assign/school/:tid" element={<AssignSchool />} />
        <Route path="assign/class/:sid/:tid" element={<AssignClass />} />
        <Route path="assign/subject/:sid/:tid" element={<AssignSubject />} />
        <Route path="invite-teacher" element={<InviteTeacher />} />

        <Route
          path="make-campus-admin/:sid/:tid"
          element={<MakeCampusAdmin />}
        />
        <Route path="assign/campus/:sid/:tid" element={<AssignCampus />} />
        <Route path="add-campus/:id" element={<AddCampus />} />
        <Route path="add-school/" element={<AddSchool />} />
        <Route path="add-student/:sid/:cid" element={<AddStudent />} />
        <Route
          path="student/profile/edit/:scid/:stid"
          element={<EditStudent />}
        />
        <Route
          path="student/report/:scid/:stid/:rid"
          element={<StudentReport />}
        />
          <Route path="e-classrooms" element={<Classrooms />} />
          <Route path="e-classroom/:sid/:cpid/:clid" element={<Classroom />} />
          <Route
            path="e-classroom/assignments/:sid/:cpid/:clid"
            element={<TeacherAssignmentsList />}
          />
          <Route
            path="e-classroom/assignments/create/:sid/:cpid/:clid"
            element={<CreateAssignment />}
          />
          <Route
            path="e-classroom/assignment/:asid"
            element={<TeacherAssignmentDetails />}
          />
          <Route
            path="e-classroom/assignment/edit/:sid/:cpid/:clid/:asid"
            element={<EditAssignment />}
          />
          <Route
            path="e-classroom/assignment/submission/:asid/:stid"
            element={<AssignmentSubmissions />}
          />
          <Route path="attendance" element={<Attendance />} />
          <Route path="invite/:iid" element={<SchoolInvitation />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="comingsoon" element={<ComingSoon />} />
        <Route path="*" element={<PageNotFound />} />
        <>
          <Route path="join-request/:id" element={<JoinRequest />} />
          <Route path="add-student/:sid/:cid" element={<AddStudent />} />
          <Route path="school/:id" element={<School />} />
          <Route path="for-you" element={<ForYou />} />
          <Route
            path="student/report/:scid/:stid/:rid"
            element={<StudentReport />}
          />
          <Route path="class/:spid/:cpid/:cid" element={<Class />} />
          <Route path="join-school/" element={<JoinSchool />} />
          <Route
            path="school/student/profile/:caid/:stid"
            element={<Student />}
          />
          <Route path="view/teacher/:cid/:id" element={<Teacher />} />
          <Route path="campus/:sid/:cid" element={<Campus />} />
          <Route path="campus/tools/pins/:sid/:cid" element={<ReportPins />} />
          <Route
            path="campus/tools/attendance/:sid/:cid"
            element={<CampusAttendance />}
          />
          <Route
            path="campus/set-location/:sid/:cid"
            element={<SetCampusLocation />}
          />
          {/* <Route path="campus/edit/:sid/:cid" element={<EditCampus />} /> */}
          <Route path="assign/class/:cid/:tid" element={<AssignClass />} />
          <Route path="assign/subject/:cid/:tid" element={<AssignSubject />} />
          <Route path="add-student/:sid/:cid" element={<AddStudent />} />
          <Route
            path="school/student/profile/edit/:scid/:stid"
            element={<EditStudent />}
          />
          <Route path="profile" element={<TeacherProfile />} />
          <Route path="profile/edit" element={<EditProfessionalProfile />} />
          <Route path="job" element={<Job />} />
          <Route path="comingsoon" element={<ComingSoon />} />
          <Route path="*" element={<PageNotFound />} />

          <Route
            path="sms/teacher"
            element={<Authenticator element={<TeacherClassRoomLayout />} />}
          >
            <Route
              path="e-classroom/chat/:sid/:cpid/:clid"
              element={<Chat />}
            />
            <Route path="comingsoon" element={<ComingSoon />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </>
      </Route>
      <Route path="competition">
        <Route index element={<CompetitionComingSoon />} />
      </Route>
    </Route>
  </>
);

export default MainRoutes;
