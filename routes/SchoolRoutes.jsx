// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import TeacherClassRoomLayout from "../layouts/ClassroomLayout";
import { SchoolWrapper } from "../layouts/SchoolWrapper";
import CampusAttendance from "../pages/attendance/CampusAttendance";
import ComingSoon from "../pages/ComingSoon";
import CompetitionComingSoon from "../pages/competition/ComingSoon";
import FeedbackForm from "../pages/FeedbackForm";
import PageNotFound from "../pages/PageNotFound";
import { AcademicCycleManager } from "../pages/school/AcademicCycleManager";
import AddCampus from "../pages/school/AddCampus";
import AddSchool from "../pages/school/AddSchool";
import AddStudent from "../pages/school/AddStudent";
import AdminProfile from "../pages/school/AdminProfile";
import AssignCampus from "../pages/school/AssignCampus";
import AssignClass from "../pages/school/AssignClass";
import AssignSchool from "../pages/school/AssignSchool";
import AssignSubject from "../pages/school/AssignSubject";
import Campus from "../pages/school/campus";
import Campuses from "../pages/school/Campuses";
import CampusSettings from "../pages/school/CampusSettings";
import ChangeSchoolLogo from "../pages/school/ChangeSchoolLogo";
import Class from "../pages/school/Class";
import Classes from "../pages/school/Classes";
import ReportPins from "../pages/school/components/ReportPins";
import EditCampus from "../pages/school/EditCampus";
import EditSchool from "../pages/school/EditSchool";
import EditStudent from "../pages/school/EditStudent";
import ForYou from "../pages/school/ForYou";
import InviteTeacher from "../pages/school/InviteTeacher";
import JoinRequest from "../pages/school/JoinRequest";
import MakeCampusAdmin from "../pages/school/MakeCampusAdmin";
import ManageSchool from "../pages/school/ManageSchool";
import School from "../pages/school/School";
import SchoolInvitation from "../pages/school/schoolInvitation";
import SchoolProfile from "../pages/school/SchoolProfile";
import Schools from "../pages/school/Schools";
import SchoolStudents from "../pages/school/SchoolStudents";
import SchoolTeachers from "../pages/school/SchoolTeachers";
import { SessionsManager } from "../pages/school/SessionsManager";
import SetCampusLocation from "../pages/school/SetCampusLocation";
import SetUpSchool from "../pages/school/SetupSchool";
import { SMS } from "../pages/school/sms";
import Student from "../pages/school/Student";
import StudentReport from "../pages/school/StudentReport";
import { Subjects } from "../pages/school/Subjects";
import Teacher from "../pages/school/Teacher";
import UploadCampusPhoto from "../pages/school/UploadCampusPhoto";
import UploadSchoolLogo from "../pages/school/UploadSchoolLogo";
import Attendance from "../pages/teacher/Attendance";
import Chat from "../pages/teacher/Chat";
import Dashboard from "../pages/teacher/Dashboard";
import EditProfessionalProfile from "../pages/teacher/EditProfessionalProfile";
import Job from "../pages/teacher/Job";
import JoinSchool from "../pages/teacher/JoinSchool";
import TeacherProfile from "../pages/teacher/TeacherProfile";

const SchoolRoutes = (
  <>
    <Route
      path="/"
      element={<Authenticator element={<SchoolWrapper />} />}
    >
      {/* Teacher/Admin dashboard routes */}
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="feedback" element={<FeedbackForm />} />
      <Route path="for-you" element={<ForYou />} />

      {/* Schools Routes */}
      <Route path="schools">
        <Route index element={<Schools />} />
        <Route path="sms" element={<SMS />} />
        <Route path="classes/:sid" element={<Classes />} />
        <Route path="sessions/:sid" element={<SessionsManager />} />
        <Route path="academic-cycles/:sid" element={<AcademicCycleManager />} />
        <Route path="students/:sid" element={<SchoolStudents />} />
        <Route path="teachers/:sid" element={<SchoolTeachers />} />
        <Route path="manage/:sid" element={<ManageSchool />} />
        <Route path="campuses/:sid" element={<Campuses />} />
        <Route path="subjects/:sid" element={<Subjects />} />
        <Route path="upload-logo/:sid" element={<UploadSchoolLogo />} />
        <Route path="change-logo/:sid" element={<ChangeSchoolLogo />} />
        <Route path="campus/upload-photo" element={<UploadCampusPhoto />} />
        <Route path=":id" element={<School />} />
        <Route path="join-request/:id" element={<JoinRequest />} />
        <Route path="edit/:id" element={<EditSchool />} />
        <Route path="profile/:id" element={<SchoolProfile />} />
        <Route path="setup/:id" element={<SetUpSchool />} />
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
          path="make-campus-school/:sid/:tid"
          element={<MakeCampusAdmin />}
        />
        <Route path="assign/campus/:sid/:tid" element={<AssignCampus />} />
        <Route path="add-campus/:id" element={<AddCampus />} />
        <Route path="add-school" element={<AddSchool />} />
        <Route path="add-student/:sid/:cid" element={<AddStudent />} />
        <Route path="add-student/:sid" element={<AddStudent />} />
        <Route
          path="student/profile/edit/:scid/:stid"
          element={<EditStudent />}
        />
        <Route
          path="student/report/:scid/:stid/:rid"
          element={<StudentReport />}
        />
        <Route path="invite/:iid" element={<SchoolInvitation />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="comingsoon" element={<ComingSoon />} />
      <Route path="school/student/profile/:caid/:stid" element={<Student />} />
      <Route path="view/teacher/:cid/:id" element={<Teacher />} />
      <Route path="class/:sid/:cid/:clid" element={<Class />} />
      <Route path="join-school" element={<JoinSchool />} />
      <Route path="profile" element={<TeacherProfile />} />
      <Route path="profile/edit" element={<EditProfessionalProfile />} />
      <Route path="job" element={<Job />} />
      </Route>
     <Route path="attendance" element={<Attendance />} />

      {/* Teacher routes */}

      {/* Teacher SMS Routes */}
      <Route
        path="sms/teacher"
        element={<Authenticator element={<TeacherClassRoomLayout />} />}
      >
        <Route path="e-classroom/chat/:sid/:cpid/:clid" element={<Chat />} />
        <Route path="comingsoon" element={<ComingSoon />} />
      </Route>

      {/* Competition */}
      <Route path="competition" element={<CompetitionComingSoon />} />

      {/* Catch-all */}
      <Route path="*" element={<PageNotFound />} />
    </Route>
  </>
);

export default SchoolRoutes;
