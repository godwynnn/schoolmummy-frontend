import { Route } from "react-router-dom";
import StudentClassroomHOC from "../HOCS/StudentClassroomHOC";
import StudentSchoolHOC from "../HOCS/StudentSchoolHOC";
import Authenticator from "../layouts/Authenticator";
import ClassRoomLayout from "../layouts/StudentClassroomLayout";
import { StudentLayoutWrapper } from "../layouts/StudentLayoutWrapper";
import ComingSoon from "../pages/ComingSoon";
import FeedbackForm from "../pages/FeedbackForm";
import PageNotFound from "../pages/PageNotFound";
import Admission from "../pages/students/Admission";
import Apply from "../pages/students/Apply";
import Chat from "../pages/students/Chat";
import Classroom from "../pages/students/classroom/Classroom";
import Classrooms from "../pages/students/classroom/Classrooms";
import Dashboard from "../pages/students/Dashboard";
import Mock from "../pages/students/mock/Mock";
import TakeMockTest from "../pages/students/mock/TakeMockTest";
import Report from "../pages/students/Report";
import Reports from "../pages/students/Reports";
import StudentAssignmentDetails from "../pages/students/school/assignment/StudentAssignmentDetails";
import Study from "../pages/students/school/lesson/Study";
import School from "../pages/students/school/School";
import SchoolInvitation from "../pages/students/school/schoolInvitation";
import Schools from "../pages/students/school/Schools";
import TestList from "../pages/students/school/test/TestList";
import SelectSchool from "../pages/students/SelectSchool";
import StudentProfile from "../pages/students/StudentProfile";
import StartTest from "../pages/teacher/classroom/cbt/components/StartTest";
import TestQuestions from "../pages/teacher/classroom/cbt/components/TestQuestions";
import PreviewTest from "../pages/teacher/classroom/cbt/PreviewTest";
import StudentClassroomRoutes from "./StudentClassroomRoutes";

const StudentRoutes = (
  <>
    <Route
      path="/student-area"
      element={<Authenticator element={<StudentLayoutWrapper />} />}
    >
      <Route path="reports" element={<Reports />} />
      <Route path="mock" element={<Mock />} />
      <Route path="mock/:mid" element={<TakeMockTest />} />
      <Route path="report/:id" element={<Report />} />
      <Route path="schools" element={<Schools />} />
      <Route path="schools" element={<StudentSchoolHOC />}>
        <Route path=":sid">
          <Route index element={<School />} />
          <Route path="assignment">
            <Route path=":asid" element={<StudentAssignmentDetails />} />
          </Route>
          <Route path="study"  element={<Study />}/>
          <Route path="tests">
            <Route index element={<TestList />} />
            <Route path=":id">
              <Route path="questions" element={<TestQuestions />} />

              <Route path="preview" element={<PreviewTest />} />

              <Route path="start" element={<StartTest />} />
            </Route>
          </Route>
        </Route>
      </Route>
      <Route path="classrooms" element={<Classrooms />} />
      <Route path="classrooms" element={<StudentClassroomHOC />}>
        <Route path=":clid">
          <Route index element={<Classroom />} />
          {StudentClassroomRoutes}
        </Route>
      </Route>

      <Route index element={<Dashboard />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="admission" element={<Admission />} />
      <Route path="apply/:id" element={<Apply />} />
      <Route path="select-school" element={<SelectSchool />} />
      <Route path="school/invite/:iid" element={<SchoolInvitation />} />
      <Route path="feedback" element={<FeedbackForm />} />

      <Route path="profile" element={<StudentProfile />} />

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

export default StudentRoutes;
