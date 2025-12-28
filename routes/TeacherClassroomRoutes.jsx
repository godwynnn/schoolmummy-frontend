// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import TeacherClassroomHOC from "../HOCS/TeacherClassroomHOC";
import AssignmentSubmissions from "../pages/teacher/classroom/assignment/teacher/AssignmentSubmissions";
import CreateAssignment from "../pages/teacher/classroom/assignment/teacher/CreateAssignment";
import EditAssignment from "../pages/teacher/classroom/assignment/teacher/EditAssignment";
import SubmissionDetails from "../pages/teacher/classroom/assignment/teacher/SubmissionDetails";
import TeacherAssignmentDetails from "../pages/teacher/classroom/assignment/teacher/TeacherAssignmentDetails";
import Classroom from "../pages/teacher/classroom/Classroom";
import Classrooms from "../pages/teacher/classroom/Classrooms";
import CreateClassroom from "../pages/teacher/classroom/CreateClassroom";
import CreateTopic from "../pages/teacher/classroom/CreateTopic";
import ManageLessons from "../pages/teacher/classroom/lesson/ManageLessons";
import CBTRoutes from "./business/CBTRoutes";

export default (
  <Route>
    <Route path="classrooms" element={<Classrooms />}></Route>
    <Route path="classrooms" element={<TeacherClassroomHOC />}>
      <Route path=":clid">
        <Route index element={<Classroom />} />
        <Route path="manage">
          {CBTRoutes}

          <Route path="assignments">
            <Route path="create" element={<CreateAssignment />} />
            <Route path="topic/create/:clid" element={<CreateTopic />} />
            <Route path=":asid" element={<TeacherAssignmentDetails />}>
              <Route index element={<TeacherAssignmentDetails />} />
              <Route path="edit" element={<EditAssignment />} />
              <Route
                path="submissions/:subid/grade"
                element={<SubmissionDetails />}
              />
              <Route
                path="submissions/:stid"
                element={<AssignmentSubmissions />}
              />
            </Route>
          </Route>
          <Route path="lessons" element={<ManageLessons />} />
        </Route>
      </Route>
    </Route>
    <Route path="create" element={<CreateClassroom />} />
    <Route path=":clid" element={<Classroom />} />
    {/* <Route path="assignments/:clid" element={<TeacherAssignmentsList />} /> */}
  </Route>
);
