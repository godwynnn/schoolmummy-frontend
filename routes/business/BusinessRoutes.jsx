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
          <Route path="campuses" element={<Campuses />} />
          <Route path="" element={<AdminSchoolHOC />}>
            <Route path=":sid">
              <Route
                path="student/:stid/report/:rid"
                element={<StudentReport />}
              />
              <Route path="assign/class/:tid" element={<AssignClass />} />
              <Route path="assign/subject/:tid" element={<AssignSubject />} />
              <Route path="teacher/profile/:id" element={<Teacher />} />
              <Route path="student/profile/:stid" element={<Student />} />
              <Route path="teachers" element={<SchoolTeachers />} />
              <Route path="students" element={<SchoolStudents />} />
              <Route index element={<School />} />

              <Route
                path="student/:stid/assign-campus"
                element={<AssignStudentCampus />}
              />
              <Route
                path="student/:stid/assign-class"
                element={<AssignStudentClass />}
              />
              <Route
                path="student/profile/edit/:stid"
                element={<EditStudent />}
              />

              <Route path="setup" element={<SetUpSchool />} />
              <Route path="set-location" element={<SetSchoolLocation />} />
              <Route path="manage">
                <Route path="attendance" element={<ManageSchoolAttendance />} />
                <Route path="campus">
                  <Route path=":cid">
                    <Route index element={<Campus />} />
                    <Route path="edit" element={<EditCampus />} />
                    <Route path="manage/pins" element={<ReportPins />} />
                    <Route
                      path="set-location"
                      element={<SetCampusLocation />}
                    />
                    <Route
                      path="manage/settings"
                      element={<CampusSettings />}
                    />
                    <Route
                      path="manage/attendance"
                      element={<ManageCampusAttendance />}
                    />
                    <Route path="manage/cards" element={<CampusIdCards />} />
                  </Route>
                </Route>
                <Route path=":level_name" element={<Classes />} />
                <Route path="faculties" element={<ManageFaculties />} />
                <Route path="departments" element={<ManageDepartments />} />
                <Route path="tests" element={<TestTypes />} />
                <Route path="sessions" element={<SessionsManager />} />
                <Route
                  path="academic-cycles"
                  element={<AcademicCycleManager />}
                />
                <Route path=":sid" element={<ManageSchool />} />
                <Route path="subjects" element={<Subjects />} />
                <Route path="upload-logo" element={<UploadSchoolLogo />} />
                <Route path="change-logo" element={<ChangeSchoolLogo />} />
                <Route
                  path="campus/upload-photo"
                  element={<UploadCampusPhoto />}
                />
                <Route path="join-request/:id" element={<JoinRequest />} />
                <Route path="edit/:id" element={<EditSchool />} />
                <Route path=":sid/manage/cards/" element={<SchoolIdCards />} />
                <Route
                  path="assign/business/schools/:tid"
                  element={<AssignSchool />}
                />
                <Route path="invite-teacher" element={<InviteTeacher />} />
                <Route
                  path="make-campus-school/:tid"
                  element={<MakeCampusAdmin />}
                />
                <Route path="assign/campus/:tid" element={<AssignCampus />} />
                <Route path="add-campus/:id" element={<AddCampus />} />

                <Route path="add-student/:cid" element={<AddStudent />} />
                <Route path="add-student" element={<AddStudent />} />
                <Route path="profile" element={<AdminProfile />} />
                <Route path="comingsoon" element={<ComingSoon />} />
                <Route path="view/teacher/:cid/:id" element={<Teacher />} />
                <Route path="class/:cid/:clid" element={<Class />} />
              </Route>
            </Route>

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
