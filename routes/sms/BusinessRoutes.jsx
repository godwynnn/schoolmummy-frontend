// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../../layouts/Authenticator";
import TeacherClassRoomLayout from "../../layouts/ClassroomLayout";
import MarkAttendance from "../../pages/attendance/MarkAttendance";

import AdminSchoolHOC from "../../HOCS/AdminSchoolHOC";
import { MainLayoutWrapper } from "../../layouts/MainLayoutWrapper";
import ComingSoon from "../../pages/ComingSoon";
import CompetitionComingSoon from "../../pages/competition/ComingSoon";
import FeedbackForm from "../../pages/FeedbackForm";
import Job from "../../pages/job/Job";
import PageNotFound from "../../pages/PageNotFound";
import { AcademicCycleManager } from "../../pages/sms/AcademicCycleManager";
import AddCampus from "../../pages/sms/AddCampus";
import AddSchool from "../../pages/sms/AddSchool";
import AddStudent from "../../pages/sms/AddStudent";
import AdminProfile from "../../pages/sms/AdminProfile";
import AssignCampus from "../../pages/sms/AssignCampus";
import AssignClass from "../../pages/sms/AssignClass";
import AssignSchool from "../../pages/sms/AssignSchool";
import AssignStudentCampus from "../../pages/sms/AssignStudentCampus";
import AssignStudentClass from "../../pages/sms/AssignStudentClass";
import AssignSubject from "../../pages/sms/AssignSubject";
import Campus from "../../pages/sms/campus";
import Campuses from "../../pages/sms/Campuses";
import CampusIdCards from "../../pages/sms/CampusIdCards";
import CampusSettings from "../../pages/sms/CampusSettings";
import ChangeSchoolLogo from "../../pages/sms/ChangeSchoolLogo";
import Class from "../../pages/sms/Class";
import Classes from "../../pages/sms/Classes";
import ReportPins from "../../pages/sms/components/ReportPins";
import EditCampus from "../../pages/sms/EditCampus";
import EditSchool from "../../pages/sms/EditSchool";
import EditStudent from "../../pages/sms/EditStudent";
import InviteTeacher from "../../pages/sms/InviteTeacher";
import JoinRequest from "../../pages/sms/JoinRequest";
import JoinSchool from "../../pages/sms/JoinSchool";
import MakeCampusAdmin from "../../pages/sms/MakeCampusAdmin";
import ManageCampusAttendance from "../../pages/sms/ManageCampusAttendance";
import ManageDepartments from "../../pages/sms/ManageDepartments";
import ManageFaculties from "../../pages/sms/ManageFaculties";
import ManageSchool from "../../pages/sms/ManageSchool";
import ManageSchoolAttendance from "../../pages/sms/ManageSchoolAttendance";
import School from "../../pages/sms/School";
import SchoolIdCards from "../../pages/sms/SchoolIdCards";
import Schools from "../../pages/sms/Schools";
import SchoolStudents from "../../pages/sms/SchoolStudents";
import SchoolTeachers from "../../pages/sms/SchoolTeachers";
import { SessionsManager } from "../../pages/sms/SessionsManager";
import SetCampusLocation from "../../pages/sms/SetCampusLocation";
import SetSchoolLocation from "../../pages/sms/SetSchoolLocation";
import SetUpSchool from "../../pages/sms/SetupSchool";
import SMSMain from "../../pages/sms/SMSMain";
import Student from "../../pages/sms/Student";
import StudentReport from "../../pages/sms/StudentReport";
import { Subjects } from "../../pages/sms/Subjects";
import Teacher from "../../pages/sms/Teacher";
import { TestTypes } from "../../pages/sms/TestTypes";
import UploadCampusPhoto from "../../pages/sms/UploadCampusPhoto";
import UploadSchoolLogo from "../../pages/sms/UploadSchoolLogo";

export default (
  <>
    <Route path="/" element={<Authenticator element={<MainLayoutWrapper />} />}>
      <Route path="/sms" element={<SMSMain />} />
      <Route path="sms">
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
                    <Route path="student/profile/:stid" element={<Student />} />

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
                  path="assign/sms/schools/:tid"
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
