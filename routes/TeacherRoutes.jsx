import { Route } from "react-router-dom";
import TeacherSchoolHOC from "../HOCS/TeacherSchoolHOC";
import Authenticator from "../layouts/Authenticator";
import ClassRoomLayout from "../layouts/StudentClassroomLayout";
import { TeacherLayoutWrapper } from "../layouts/TeacherLayoutWrapper";
import ComingSoon from "../pages/ComingSoon";
import FeedbackForm from "../pages/FeedbackForm";
import PageNotFound from "../pages/PageNotFound";
import Admission from "../pages/students/Admission";
import Apply from "../pages/students/Apply";
import Chat from "../pages/students/Chat";
import Mock from "../pages/students/mock/Mock";
import SelectSchool from "../pages/students/SelectSchool";
import StudentProfile from "../pages/students/StudentProfile";
import Dashboard from "../pages/teacher/Dashboard";
import Report from "../pages/teacher/Report";
import Reports from "../pages/teacher/Reports";
import EditAssignment from "../pages/teacher/school/assignment/components/EditAssignment";
import StudentSubmissions from "../pages/teacher/school/assignment/StudentSubmissions";
import SubmissionDetails from "../pages/teacher/school/assignment/SubmissionDetails";
import TeacherAssignmentDetails from "../pages/teacher/school/assignment/TeacherAssignmentDetails";
import CreateSchoolClassTest from "../pages/teacher/school/CreateSchoolClassTest";
import CreatorTestDetails from "../pages/teacher/school/CreatorTestDetails";
import ManageLessons from "../pages/teacher/school/lesson/ManageLessons";
import ManageReports from "../pages/teacher/school/ManageReports";
import ManageSchoolClassTests from "../pages/teacher/school/ManageSchoolClassTests";
import SchoolInvitation from "../pages/teacher/school/schoolInvitation";
import Schools from "../pages/teacher/school/Schools";
import Student from "../pages/teacher/school/Student";
import TeacherSchool from "../pages/teacher/school/TeacherSchool";
import TeacherClassroomRoutes from "./TeacherClassroomRoutes";

export default (
  <>
    <Route
      path="/teacher-workspace"
      element={<Authenticator element={<TeacherLayoutWrapper />} />}
    >
      {TeacherClassroomRoutes}
      <Route path="reports" element={<Reports />} />
      <Route path="mock" element={<Mock />} />
      <Route path="school/:spid" element={<TeacherSchoolHOC />}>
        <Route path="class/:cpid">
          <Route path="student/report/:id" element={<Report />} />
          <Route path="student/profile/:stid" element={<Student />} />
          <Route index element={<TeacherSchool />} />
          <Route path="manage">
            <Route path="reports" element={<ManageReports />} />
            <Route path="lessons" element={<ManageLessons />} />
            <Route path="assignments">
              <Route path=":asid">
                <Route index element={<TeacherAssignmentDetails />} />
                <Route path="edit" element={<EditAssignment />} />
                <Route
                  path="submissions/:stid/submission/:subid/grade"
                  element={<SubmissionDetails />}
                />
                <Route
                  path="submissions/:stid"
                  element={<StudentSubmissions />}
                />
              </Route>
            </Route>{" "}
            <Route path="tests">
            <Route  index element={<ManageSchoolClassTests />} />
              <Route path="create" element={<CreateSchoolClassTest />} />

              <Route path=":id" element={<CreatorTestDetails />} />
            </Route>
          </Route>
          {/* <Route path="assignment/:asid">
            <Route index element={<TeacherAssignmentDetails />} />
            <Route path="edit" element={<EditAssignment />} />
            <Route
              path="submission/:subid/grade"
              element={<SubmissionDetails />}
            />
            <Route
              path="submissions/:stid"
              element={<StudentSubmissions />}
            />
          </Route> */}
        </Route>
      </Route>

      <Route index element={<Dashboard />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="admission" element={<Admission />} />
      <Route path="apply/:id" element={<Apply />} />
      <Route path="select-school" element={<SelectSchool />} />
      <Route path="schools" element={<Schools />} />
      <Route path="school/invite/:iid" element={<SchoolInvitation />} />

      <Route path="profile" element={<StudentProfile />} />
      {/* <Route path="classrooms" element={<Classrooms />} />
      <Route path="classroom">
        <Route path=":clid">
          <Route index element={<Classroom />} />
        </Route>
      </Route> */}

      <Route path="feedback" element={<FeedbackForm />} />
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
