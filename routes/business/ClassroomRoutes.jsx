// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import AssignmentSubmissions from "../../pages/classroom/assignment/teacher/AssignmentSubmissions";
import CreateAssignment from "../../pages/classroom/assignment/teacher/CreateAssignment";
import EditAssignment from "../../pages/classroom/assignment/teacher/EditAssignment";
import SubmissionDetails from "../../pages/classroom/assignment/teacher/SubmissionDetails";
import TeacherAssignmentDetails from "../../pages/classroom/assignment/teacher/TeacherAssignmentDetails";
import Classroom from "../../pages/classroom/Classroom";
import Classrooms from "../../pages/classroom/Classrooms";
import CreateClassroom from "../../pages/classroom/CreateClassroom";
import CreateTopic from "../../pages/classroom/CreateTopic";
import ManageLessons from "../../pages/classroom/lesson/teacher/ManageLessons";
import CBTRoutes from "./CBTRoutes";

const ClassroomRoutes = (
  <Route>
    <Route path="classrooms" element={<Classrooms />}></Route>
    <Route path="classroom">
      <Route path=":clid">

        <Route index element={<Classroom />} />
        <Route path="manage">
        {CBTRoutes}
          <Route path="lessons" element={<ManageLessons />} />
        </Route>
      </Route>
      <Route path="create" element={<CreateClassroom />} />
      <Route path=":clid" element={<Classroom />} />
      {/* <Route path="assignments/:clid" element={<TeacherAssignmentsList />} /> */}
      <Route path="assignment/create/:clid" element={<CreateAssignment />} />
      <Route path="topic/create/:clid" element={<CreateTopic />} />
      <Route
        path=":clid/assignment/:asid"
        element={<TeacherAssignmentDetails />}
      />
      <Route
        path="assignment/edit/:sid/:cpid/:clid/:asid"
        element={<EditAssignment />}
      />
      <Route
        path=":clid/assignment/:asid/submission/:subid/grade"
        element={<SubmissionDetails />}
      />
      <Route
        path="assignment/:asid/submissions/:stid"
        element={<AssignmentSubmissions />}
      />
    </Route>
  </Route>
);

export default ClassroomRoutes;
