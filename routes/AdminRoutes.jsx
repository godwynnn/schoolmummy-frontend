import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import AdminLayoutWrapper from "../layouts/AdminLayoutWrapper";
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

const AdminRoutes = (
  <Route
    path="sms"
    element={<Authenticator element={<AdminLayoutWrapper />} />}
  >
    <Route index element={<Home />} />
    <Route path="for-you" element={<ForYou />} />
    {/* <Route path="set-plan/:name" element={<School />} /> */}
    <Route path="admin">
      <Route index element={<SMS />} />
      <Route path="dashboard" element={<SMS />} />
      <Route path="schools" element={<Schools />} />
      <Route path="jobs" element={<Jobs />} />
      <Route path="school/upload-logo/:sid" element={<UploadSchoolLogo />} />
      <Route path="school/change-logo/:sid" element={<ChangeSchoolLogo />} />
      <Route path="campus/upload-photo" element={<UploadCampusPhoto />} />
      <Route path="school/:id" element={<School />} />
      <Route path="join-request/:id" element={<JoinRequest />} />
      <Route path="school/edit/:id" element={<EditSchool />} />
      <Route path="student/profile/:scid/:stid" element={<Student />} />
      <Route path="teacher/profile/:id" element={<Teacher />} />
      <Route path="teacher/profile/:sid/:id" element={<Teacher />} />
      <Route path="campus/:sid/:cid" element={<Campus />} />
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
      <Route path="campus/edit/:sid/:cid" element={<EditCampus />} />
      <Route path="assign/school/:tid" element={<AssignSchool />} />
      <Route path="assign/class/:sid/:tid" element={<AssignClass />} />
      <Route path="assign/subject/:sid/:tid" element={<AssignSubject />} />
      <Route path="invite-teacher" element={<InviteTeacher />} />

      <Route path="make-campus-admin/:sid/:tid" element={<MakeCampusAdmin />} />
      <Route path="assign/campus/:sid/:tid" element={<AssignCampus />} />
      <Route path="school/add-campus/:id" element={<AddCampus />} />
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
    </Route>
    <Route path="profile" element={<AdminProfile />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />
  </Route>
);

export default AdminRoutes;
