// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import PageNotFound from "../pages/PageNotFound";
import Classrooms from "../pages/teacher/classroom/Classrooms";
import Chat from "../pages/teacher/Chat";
import TeacherAssignmentsList from "../pages/teacher/classroom/TeacherAssignmentsList";
import CreateAssignment from "../pages/teacher/classroom/CreateAssignment";
import EditAssignment from "../pages/teacher/classroom/EditAssignment";
import TeacherAssignmentDetails from "../pages/teacher/classroom/TeacherAssignmentDetails";
import AssignmentSubmissions from "../pages/teacher/classroom/AssignmentSubmissions";
import CreateClassroom from "../pages/classroom/CreateClassroom";
import ClassroomLayout from "../layouts/ClassroomLayout";
import Classroom from "../pages/classroom/Classroom";

const ClassroomRoutes = (
  <>
      <Route path="e-classrooms"    element={<Authenticator element={<ClassroomLayout />} />}>
        <Route index element={<Classrooms />} />
        <Route path="create" element={<CreateClassroom />} />
        <Route path=":clid" element={<Classroom />} />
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
      <Route path="*" element={<PageNotFound />} />

  </>
);

export default ClassroomRoutes;
