import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ClassRoomLayout from "../layouts/StudentClassroomLayout";
import StudentLayout from "../layouts/StudentLayout";
import ComingSoon from "../pages/ComingSoon";
import PageNotFound from "../pages/PageNotFound";
import Admission from "../pages/students/Admission";
import Apply from "../pages/students/Apply";
import Chat from "../pages/students/Chat";
import StudentAssignmentDetails from "../pages/students/classroom/StudentAssignmentDetails";
import StudentAssignmentsList from "../pages/students/classroom/StudentAssignmentsList";
import Classrooms from "../pages/students/Classrooms";
import Report from "../pages/students/Report";
import Reports from "../pages/students/Reports";
import SelectSchool from "../pages/students/SelectSchool";
import StudentProfile from "../pages/students/StudentProfile";
import StudentDashboard from "../pages/students/SudentDashboard";

const StudentRoutes = (
  <>
    <Route
      path="/"
      element={<Authenticator element={<StudentLayout />} />}
    >
      <Route path="reports" element={<Reports />} />
      <Route path="report/:id" element={<Report />} />
      <Route index element={<StudentDashboard />} />
      <Route path="dashboard" element={<StudentDashboard />} />
      <Route path="admission" element={<Admission />} />
      <Route path="apply/:id" element={<Apply />} />
      <Route path="select-school" element={<SelectSchool />} />
      <Route path="profile" element={<StudentProfile />} />
      <Route path="classrooms" element={<Classrooms />} />
      <Route path="classroom/assignments" element={<StudentAssignmentsList />} />
      <Route path="classroom/assignment/:asid" element={<StudentAssignmentDetails />} />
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
