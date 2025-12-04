// routes/MainRoutes.jsx
import { Route } from "react-router-dom";
import { MainLayoutWrapper } from "../layouts/MainLayoutWrapper";
import AssignmentSubmissions from "../pages/classroom/AssignmentSubmissions";
import CreatorTestDetails from "../pages/classroom/cbt/CreatorTestDetails";
import PreviewTest from "../pages/classroom/cbt/PreviewTest";
import Tests from "../pages/classroom/cbt/Tests";
import Classroom from "../pages/classroom/Classroom";
import CreateAssignment from "../pages/classroom/CreateAssignment";
import CreateClassroom from "../pages/classroom/CreateClassroom";
import CreateTopic from "../pages/classroom/CreateTopic";
import EditAssignment from "../pages/classroom/EditAssignment";
import Study from "../pages/classroom/Study";
import SubmissionDetails from "../pages/classroom/SubmissionDetails";
import TeacherAssignmentDetails from "../pages/classroom/TeacherAssignmentDetails";
import PageNotFound from "../pages/PageNotFound";
import TestList from "../pages/business/cbt/components/TestList";
import CreateTestPage from "../pages/business/cbt/CreateTestPage";
import CreateClassTest from "../pages/business/cbt/CreateClassTest";
import CreateCompetitionTest from "../pages/business/cbt/CreateCompetitionTest";
import OrganizationManagement from "../pages/business/cbt/components/OrganizationManagement";
import RegisterCompetition from "../pages/business/cbt/components/RegisterCompetition";
import StartTest from "../pages/business/cbt/components/StartTest";
// import { createTest } from "../src/services/cbtService";
import CompetitionList from "../pages/business/cbt/components/CompetitionList";
import CompetitionQuestions from "../pages/business/cbt/components/CompetitionQuestions";
import Classrooms from "../pages/students/Classrooms";


const ClassroomRoutes = (
  <Route>
      <Route path="/" element={<MainLayoutWrapper />}>
    
    <Route path="classrooms" element={<Classrooms />}></Route>
    <Route path="classroom">
      <Route path=":clid">
                  <Route path="tests" element={<Tests />} />
      <Route path="study" element={<Study />} />
        <Route path="cbt">
          {/* ✅ Default Home Page */}
          {/* <Route index element={<ClassroomCbtHome />} /> */}

          {/* ✅ Create and Manage Tests */}
          {/* <Route path="create" element={<CreateTest />} /> */}
          {/* <Route path="tests" element={<TestList />} /> */}
          
          <Route path="test/:id" element={<CreatorTestDetails />} />
          {/* Preview Created test */}
          <Route path="test/preview/:id" element={<PreviewTest />} />

          {/* ✅ New Create Pages */}
          <Route path="create-test" element={<CreateTestPage />} />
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
  </Route>
);

export default ClassroomRoutes;
