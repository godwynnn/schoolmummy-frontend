// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import AssignmentSubmissions from "../../pages/classroom/assignment/teacher/AssignmentSubmissions";
import CreateAssignment from "../../pages/classroom/assignment/teacher/CreateAssignment";
import EditAssignment from "../../pages/classroom/assignment/teacher/EditAssignment";
import SubmissionDetails from "../../pages/classroom/assignment/teacher/SubmissionDetails";
import TeacherAssignmentDetails from "../../pages/classroom/assignment/teacher/TeacherAssignmentDetails";
import CompetitionList from "../../pages/classroom/cbt/components/CompetitionList";
import CompetitionQuestions from "../../pages/classroom/cbt/components/CompetitionQuestions";
import OrganizationManagement from "../../pages/classroom/cbt/components/OrganizationManagement";
import RegisterCompetition from "../../pages/classroom/cbt/components/RegisterCompetition";
import StartTest from "../../pages/classroom/cbt/components/StartTest";
import CreateClassTest from "../../pages/classroom/cbt/CreateClassTest";
import CreateCompetitionTest from "../../pages/classroom/cbt/CreateCompetitionTest";
import CreateTestPage from "../../pages/classroom/cbt/CreateTestPage";
import CreatorTestDetails from "../../pages/classroom/cbt/CreatorTestDetails";
import PreviewTest from "../../pages/classroom/cbt/PreviewTest";
import ManageTests from "../../pages/classroom/cbt/teacher/ManageTests";
import Classroom from "../../pages/classroom/Classroom";
import Classrooms from "../../pages/classroom/Classrooms";
import CreateClassroom from "../../pages/classroom/CreateClassroom";
import CreateTopic from "../../pages/classroom/CreateTopic";
import ManageLessons from "../../pages/classroom/lesson/teacher/ManageLessons";
import PageNotFound from "../../pages/PageNotFound";

const ClassroomRoutes = (
  <Route>
    <Route path="classrooms" element={<Classrooms />}></Route>
    <Route path="classroom">
      <Route path=":clid">
        <Route index element={<Classroom />} />
        <Route path="manage">
          <Route path="lessons" element={<ManageLessons />} />
          <Route path="tests" element={<ManageTests />} />
        <Route path="test">
          <Route path=":id" element={<CreatorTestDetails />} />
          {/* Preview Created test */}
          <Route path="preview/:id" element={<PreviewTest />} />

          {/* ✅ New Create Pages */}
          <Route path="create" element={<CreateTestPage />} />
          <Route path="create-class-test" element={<CreateClassTest />} />
          <Route
            path="create/competition"
            element={<CreateCompetitionTest />}
          />

          {/* ✅ Organization and Management */}
          <Route path="organizations" element={<OrganizationManagement />} />

          {/* ✅ Test and Competition Entry */}
          <Route path="start/:id" element={<StartTest />} />
          <Route path="register/:id" element={<RegisterCompetition />} />

          {/* ✅ Competitions */}
          <Route path="competitions" element={<CompetitionList />} />
          <Route
            path="competition/:id/questions"
            element={<CompetitionQuestions />}
          />

          {/* ✅ 404 Fallback */}
          <Route path="*" element={<PageNotFound />} />
        </Route>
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
