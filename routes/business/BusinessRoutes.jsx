// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../../layouts/Authenticator";
import { BusinessLayoutWrapper } from "../../layouts/BusinessLayoutWrapper";
import TeacherClassRoomLayout from "../../layouts/ClassroomLayout";
import MarkAttendance from "../../pages/attendance/MarkAttendance";

import AdminSchoolHOC from "../../HOCS/AdminSchoolHOC";
import BusinessDashboard from "../../pages/business/cbt/BusinessDashboard";
import ComingSoon from "../../pages/ComingSoon";
import CompetitionComingSoon from "../../pages/competition/ComingSoon";
import FeedbackForm from "../../pages/FeedbackForm";
import Job from "../../pages/job/Job";
import PageNotFound from "../../pages/PageNotFound";
import { AcademicCycleManager } from "../../pages/school/AcademicCycleManager";
import AddCampus from "../../pages/school/AddCampus";
import AddSchool from "../../pages/school/AddSchool";
import AddStudent from "../../pages/school/AddStudent";
import AdminProfile from "../../pages/school/AdminProfile";
import AssignCampus from "../../pages/school/AssignCampus";
import AssignClass from "../../pages/school/AssignClass";
import AssignSchool from "../../pages/school/AssignSchool";
import AssignStudentCampus from "../../pages/school/AssignStudentCampus";
import AssignStudentClass from "../../pages/school/AssignStudentClass";
import AssignSubject from "../../pages/school/AssignSubject";
import Campus from "../../pages/school/campus";
import Campuses from "../../pages/school/Campuses";
import CampusIdCards from "../../pages/school/CampusIdCards";
import CampusSettings from "../../pages/school/CampusSettings";
import ChangeSchoolLogo from "../../pages/school/ChangeSchoolLogo";
import Class from "../../pages/school/Class";
import Classes from "../../pages/school/Classes";
import ReportPins from "../../pages/school/components/ReportPins";
import EditCampus from "../../pages/school/EditCampus";
import EditSchool from "../../pages/school/EditSchool";
import EditStudent from "../../pages/school/EditStudent";
import InviteTeacher from "../../pages/school/InviteTeacher";
import JoinRequest from "../../pages/school/JoinRequest";
import JoinSchool from "../../pages/school/JoinSchool";
import MakeCampusAdmin from "../../pages/school/MakeCampusAdmin";
import ManageCampusAttendance from "../../pages/school/ManageCampusAttendance";
import ManageDepartments from "../../pages/school/ManageDepartments";
import ManageFaculties from "../../pages/school/ManageFaculties";
import ManageSchool from "../../pages/school/ManageSchool";
import ManageSchoolAttendance from "../../pages/school/ManageSchoolAttendance";
import School from "../../pages/school/School";
import SchoolIdCards from "../../pages/school/SchoolIdCards";
import Schools from "../../pages/school/Schools";
import SchoolStudents from "../../pages/school/SchoolStudents";
import SchoolTeachers from "../../pages/school/SchoolTeachers";
import { SessionsManager } from "../../pages/school/SessionsManager";
import SetCampusLocation from "../../pages/school/SetCampusLocation";
import SetSchoolLocation from "../../pages/school/SetSchoolLocation";
import SetUpSchool from "../../pages/school/SetupSchool";
import Student from "../../pages/school/Student";
import StudentReport from "../../pages/school/StudentReport";
import { Subjects } from "../../pages/school/Subjects";
import Teacher from "../../pages/school/Teacher";
import { TestTypes } from "../../pages/school/TestTypes";
import UploadCampusPhoto from "../../pages/school/UploadCampusPhoto";
import UploadSchoolLogo from "../../pages/school/UploadSchoolLogo";

export default (
  <>
    <Route
      path="/"
      element={<Authenticator element={<BusinessLayoutWrapper />} />}
    >
      <Route path="/business-dashboard" element={<BusinessDashboard />} />
      <Route path="business">
        <Route path="schools">
          <Route index element={<Schools />} />
          <Route path="add" element={<AddSchool />} />
          <Route path="" element={<AdminSchoolHOC />}>
            <Route path=":sid">
              <Route index element={<School />} />
              <Route
                path="manage/attendance"
                element={<ManageSchoolAttendance />}
              />

              <Route
                path="student/:stid/assign-campus"
                element={<AssignStudentCampus />}
              />
              <Route
                path="student/:stid/assign-class"
                element={<AssignStudentClass />}
              />

            <Route path="setup" element={<SetUpSchool />} />
              <Route path="set-location" element={<SetSchoolLocation />} />
            </Route>
            <Route path="manage/:level_name/:sid" element={<Classes />} />
            <Route path="manage/faculties/:sid" element={<ManageFaculties />} />
            <Route
              path="manage/departments/:sid"
              element={<ManageDepartments />}
            />
            <Route path="tests/:sid" element={<TestTypes />} />
            <Route path="sessions/:sid" element={<SessionsManager />} />
            <Route
              path="academic-cycles/:sid"
              element={<AcademicCycleManager />}
            />
            <Route path="students/:sid" element={<SchoolStudents />} />
            <Route path="teachers/:sid" element={<SchoolTeachers />} />
            <Route path="manage/:sid" element={<ManageSchool />} />
            <Route path="campuses/:sid" element={<Campuses />} />
            <Route path="subjects/:sid" element={<Subjects />} />
            <Route path="upload-logo/:sid" element={<UploadSchoolLogo />} />
            <Route path="change-logo/:sid" element={<ChangeSchoolLogo />} />
            <Route path="campus/upload-photo" element={<UploadCampusPhoto />} />
            <Route path="join-request/:id" element={<JoinRequest />} />
            <Route path="edit/:id" element={<EditSchool />} />
            <Route path=":sid/student/profile/:stid" element={<Student />} />
            <Route path="teacher/profile/:id" element={<Teacher />} />
            <Route path="teacher/profile/:sid/:id" element={<Teacher />} />
            <Route path="campus/:sid/:cid" element={<Campus />} />
            <Route path="campus/edit/:sid/:cid" element={<EditCampus />} />
            <Route
              path="campus/manage/pins/:sid/:cid"
              element={<ReportPins />}
            />
            <Route
              path="campus/manage/settings/:sid/:cid"
              element={<CampusSettings />}
            />
            <Route
              path="campus/manage/attendance/:sid/:cid"
              element={<ManageCampusAttendance />}
            />
            <Route
              path="campus/manage/cards/:sid/:cid"
              element={<CampusIdCards />}
            />
            <Route path=":sid/manage/cards/" element={<SchoolIdCards />} />
            <Route
              path="campus/set-location/:sid/:cid"
              element={<SetCampusLocation />}
            />
            <Route
              path="assign/business/schools/:tid"
              element={<AssignSchool />}
            />
            <Route path="assign/class/:sid/:tid" element={<AssignClass />} />
            <Route
              path="assign/subject/:sid/:tid"
              element={<AssignSubject />}
            />
            <Route path="invite-teacher" element={<InviteTeacher />} />
            <Route
              path="make-campus-school/:sid/:tid"
              element={<MakeCampusAdmin />}
            />
            <Route path="assign/campus/:sid/:tid" element={<AssignCampus />} />
            <Route path="add-campus/:id" element={<AddCampus />} />

            <Route path="add-student/:sid/:cid" element={<AddStudent />} />
            <Route path="add-student/:sid" element={<AddStudent />} />
            <Route
              path=":scid/student/profile/edit/:stid"
              element={<EditStudent />}
            />
            <Route
              path="student/report/:scid/:stid/:rid"
              element={<StudentReport />}
            />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="comingsoon" element={<ComingSoon />} />
            <Route
              path="school/student/profile/:caid/:stid"
              element={<Student />}
            />
            <Route path="view/teacher/:cid/:id" element={<Teacher />} />
            <Route path="class/:sid/:cid/:clid" element={<Class />} />
            <Route path="join-school" element={<JoinSchool />} />
            <Route path="job" element={<Job />} />

            <Route path="attendance" element={<MarkAttendance />} />
          </Route>
        </Route>
        {/* Classroom routes */}

        {/* CBT ROUTES */}
        {/* {CBTRoutes} */}
        {/* Teacher routes */}

        {/* Teacher SMS Routes */}
        <Route
          path="sms/teacher"
          element={<Authenticator element={<TeacherClassRoomLayout />} />}
        >
          <Route path="feedback" element={<FeedbackForm />} />

          {/* <Route path="classroom/chat/:sid/:cpid/:clid" element={<Chat />} /> */}
          <Route path="comingsoon" element={<ComingSoon />} />
        </Route>

        {/* Competition */}
        <Route path="competition" element={<CompetitionComingSoon />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<PageNotFound />} />
    </Route>
  </>
);
