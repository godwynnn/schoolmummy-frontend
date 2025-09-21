// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import PageNotFound from "../pages/PageNotFound";
import Classrooms from "../pages/teacher/classroom/Classrooms";
import Chat from "../pages/teacher/Chat";
import Classroom from "../pages/teacher/classroom/Classroom";
import TeacherAssignmentsList from "../pages/teacher/classroom/TeacherAssignmentsList";
import CreateAssignment from "../pages/teacher/classroom/CreateAssignment";
import EditAssignment from "../pages/teacher/classroom/EditAssignment";
import TeacherAssignmentDetails from "../pages/teacher/classroom/TeacherAssignmentDetails";
import AssignmentSubmissions from "../pages/teacher/classroom/AssignmentSubmissions";
import CreateClassroom from "../pages/classroom/CreateClassroom";
import ClassroomLayout from "../layouts/ClassroomLayout";

const ClassroomRoutes = (
  <>
    <Route
      path="/"
      element={<Authenticator element={<ClassroomLayout />} />}
    >
    
      {/* E-Classrooms */}
      <Route path="e-classrooms">
        <Route index element={<Classrooms />} />
        <Route path="create" element={<CreateClassroom />} />
        <Route path=":clid" element={<Classroom />} />
        <Route path=":sid/:cpid/:clid" element={<Classroom />} />
        <Route path="assignments/:clid" element={<TeacherAssignmentsList />} />
        <Route path="assignment/create/:clid" element={<CreateAssignment />} />
        <Route path="assignment/:asid" element={<TeacherAssignmentDetails />} />
        <Route
          path="assignment/edit/:sid/:cpid/:clid/:asid"
          element={<EditAssignment />}
        />
        <Route
          path="assignment/submission/:asid/:stid"
          element={<AssignmentSubmissions />}
        />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<PageNotFound />} />
    </Route>
  </>
);

export default ClassroomRoutes;
