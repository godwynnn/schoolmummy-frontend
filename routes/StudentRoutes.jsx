import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ClassRoomLayout from "../layouts/StudentClassroomLayout";
import { StudentLayoutWrapper } from "../layouts/StudentLayoutWrapper";
import Classroom from "../pages/classroom/Classroom";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
import Admission from "../pages/students/Admission";
import Apply from "../pages/students/Apply";
import Chat from "../pages/students/Chat";
import StudentAssignmentDetails from "../pages/students/classroom/StudentAssignmentDetails";
import StudentAssignmentsList from "../pages/students/classroom/StudentAssignmentsList";
import Classrooms from "../pages/students/Classrooms";
import Dashboard from "../pages/students/Dashboard";
import Mock from "../pages/students/mock/Mock";
import Report from "../pages/students/Report";
import Reports from "../pages/students/Reports";
import School from "../pages/students/school/School";
import SchoolInvitation from "../pages/students/school/schoolInvitation";
import Schools from "../pages/students/school/Schools";
import SelectSchool from "../pages/students/SelectSchool";
import StudentProfile from "../pages/students/StudentProfile";

const StudentRoutes = (
  <>
    <Route
      path="/student-area"
      element={<Authenticator element={<StudentLayoutWrapper />} />}
    >
      <Route path="reports" element={<Reports />} />
      <Route path="mock" element={<Mock />} />
      <Route path="report/:id" element={<Report />} />
      <Route path="school/:spid">
        <Route index element={<School />} />
      </Route>

      <Route index element={<Dashboard />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="admission" element={<Admission />} />
      <Route path="apply/:id" element={<Apply />} />
      <Route path="select-school" element={<SelectSchool />} />
      <Route path="schools" element={<Schools />} />
      <Route path="school/invite/:iid" element={<SchoolInvitation />} />

      <Route path="profile" element={<StudentProfile />} />
      <Route path="classrooms" element={<Classrooms />} />
      <Route path="classroom">
        <Route path=":clid">
          <Route index element={<Classroom />} />
        </Route>
        <Route path="assignments" element={<StudentAssignmentsList />} />
        <Route
          path=":clid/assignment/:asid"
          element={<StudentAssignmentDetails />}
        />
      </Route>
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
