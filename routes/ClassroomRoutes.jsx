// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import Authenticator from "../layouts/Authenticator";
import ClassroomLayout from "../layouts/ClassroomLayout";
import PageNotFound from "../pages/PageNotFound";
import AssignmentSubmissions from "../pages/classroom/AssignmentSubmissions";
import Classroom from "../pages/classroom/Classroom";
import Classrooms from "../pages/classroom/Classrooms";
import CreateAssignment from "../pages/classroom/CreateAssignment";
import CreateClassroom from "../pages/classroom/CreateClassroom";
import EditAssignment from "../pages/classroom/EditAssignment";
import TeacherAssignmentDetails from "../pages/classroom/TeacherAssignmentDetails";
import TeacherAssignmentsList from "../pages/classroom/TeacherAssignmentsList";

const ClassroomRoutes = (
  <>
      <Route path="business"    element={<Authenticator element={<ClassroomLayout />} />}>
      <Route path="classrooms" element={<Classrooms />} >
        </Route>
      <Route path="classroom" >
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
      </Route>
      <Route path="*" element={<PageNotFound />} />

  </>
);

export default ClassroomRoutes;
