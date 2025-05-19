import React from "react";
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import AdminLayoutWrapper from "../layouts/AdminLayoutWrapper";
import Schools from "../pages/admin/Schools";
import ChoosePlan from "../pages/admin/ChoosePlan";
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
import EditProfile from "../pages/profile/EditProfile";
import { Dashboard } from "../pages/admin/Dashboard";
import Billing from "../pages/Billing";
import AssignSchool from "../pages/admin/AssignSchool";
import AssignCampus from "../pages/admin/AssignCampus";
import AssignClass from "../pages/admin/AssignClass";
import MakeCampusAdmin from "../pages/admin/MakeCampusAdmin";
import AssignSubject from "../pages/admin/AssignSubject";
import UploadSchoolLogo from "../pages/admin/UploadSchoolLogo";
import SplashScreen from "../pages/SplashScreen";
import UploadCampusPhoto from "../pages/admin/UploadCampusPhoto";
import SetCampusLocation from "../pages/admin/SetCampusLocation";
import PageNotFound from "../pages/PageNotFound";
import ForYou from "../pages/admin/ForYou";

const AdminRoutes =
  <Route
    path="/admin"
    element={ <SplashScreen Element = {<Authenticator Element={<AdminLayoutWrapper />} />} />}
  >
    <Route index element={<Dashboard />} />
    <Route path="dashboard" element={<Dashboard />} />
    <Route path="for-you" element={<ForYou />} />
    <Route path="schools" element={<Schools />} />
    <Route path="profile/billing" element={<Billing />} />
    <Route path="choose-plan" element={<ChoosePlan />} />
    <Route path="school/upload-logo/:sid" element={<UploadSchoolLogo />} />
    <Route path="campus/upload-photo" element={<UploadCampusPhoto />} />
    {/* <Route path="set-plan/:name" element={<School />} /> */}
    <Route path="school/:id" element={<School />} />
    <Route path="join-request/:id" element={<JoinRequest />} />
    <Route path="school/edit/:id" element={<EditSchool />} />
    <Route path="student/profile/:id" element={<Student />} />
    <Route path="teacher/profile/:id" element={<Teacher />} />
    <Route path="teacher/profile/:sid/:id" element={<Teacher />} />
    <Route path="campus/:sid/:cid" element={<Campus />} />
    <Route path="campus/set-location/:sid/:cid" element={<SetCampusLocation />} />
    <Route path="campus/edit/:sid/:cid" element={<EditCampus />} />
    <Route path="assign/school/:tid" element={<AssignSchool />} />
    <Route path="assign/class/:tid" element={<AssignClass />} />
      <Route path="assign/subject/:tid" element={<AssignSubject />} />
  
    <Route path="make-campus-admin/:sid/:tid" element={<MakeCampusAdmin />} />
    <Route path="assign/campus/:sid/:tid" element={<AssignCampus />} />
    <Route path="school/add-campus/:id" element={<AddCampus />} />
    <Route path="add-school/" element={<AddSchool />} />
    <Route path="add-student/:sid/:cid" element={<AddStudent />} />
    <Route path="student/profile/edit/:id" element={<EditStudent />} />
    <Route path="profile" element={<AdminProfile />} />
    <Route path="edit-profile" element={<EditProfile />} />
    <Route path="comingsoon" element={<ComingSoon />} />
    <Route path="*" element={<PageNotFound />} />

  </Route>


export default AdminRoutes;
