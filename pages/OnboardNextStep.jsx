import { ArrowRight, ClipboardList, School, User, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import { useModalContext } from "../contexts/ModalContext";
import { useSchoolsContext } from "../contexts/sms/schools/schoolsContext";
import { useStudentMockTestsContext } from "../contexts/student/StudentMockTestsContext";
import { useUserContext } from "../contexts/UserContext";
import { submitRequest } from "../utils/submitRequest";
import AddSchool from "./sms/AddSchool";
import MockForm from "./students/mock/components/MockForm";
import CreateClassroom from "./teacher/classroom/CreateClassroom";

export default function OnboardNextStep() {
  const navigate = useNavigate();
  const { setModalStatus } = useModalContext();
  const { user, getUser, setUser } = useUserContext();
  const { tests, getTests, quota, setTests } = useStudentMockTestsContext();

  const { schools, setSchools } = useSchoolsContext();
  document.title = "Welcome - SchoolMummy";
  const handleAction = (step) => {
    setUser((prev) => ({
      ...prev,
      has_taken_onboard_next_step: true,
    }));
    submitRequest({
      url: "/auth/onboarding-step",
      method: "PUT",
      data: { step_taken: step },
      onSuccess: () => {},
      onError: () => {
        // toast.error("Unable to update onboarding status");
      },
    });
  };

  return (
    <div className="min-h-screen  flex items-center justify-center">
      {user != null ? (
        user ? (
          <div className="px-6 py-10 max-w-2xl">
            {/* Header */}
            <div className="mb-10">
              <h1 className="text-4xl font-extrabold text-gray-900  mb-3">
                Welcome, {user?.first_name}!, What would you like to do first?
              </h1>
              <p className="text-lg text-gray-600  max-w-2xl">
                Choose the action that best matches why you signed up. You can
                complete the others anytime from your dashboard.
              </p>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {/* Create Mock Test */}

              {/* Create School */}
              <ActionCard
                icon={<School className="size-6" />}
                title="Create a School"
                description="Register your institution and start managing students, teachers, and academics."
                onClick={() => {
                  setModalStatus({
                    isOpen: true,
                    content: <AddSchool setSchools={setSchools} />,
                    title: "Add School",
                  });
                  handleAction("create_school");
                }}
              />

              <ActionCard
                icon={<ClipboardList className="size-6" />}
                title="Create a Mock Test"
                description="Generate practice questions instantly using our AI-powered CBT engine for exams and assessments."
                onClick={() => {
                  setModalStatus({
                    isOpen: true,
                    content: <MockForm getTests={getTests} quota={quota} />,
                    title: "Create Mock Test",
                  });
                  handleAction("create_mock_test");
                }}
              />

              {/* Setup Profile */}
              <ActionCard
                icon={<User className="size-6" />}
                title="Set Up Your Professional Profile"
                description="Build your teaching profile to showcase your role, subjects, and experience to schools hiring educators."
                onClick={() => {
                  handleAction("update_professional_profile");
                  navigate("/profile/professional/edit");
                }}
              />

              {/* Create Classroom */}
              <ActionCard
                icon={<Users className="size-6" />}
                title="Create a Classroom"
                description="Set up classrooms to manage lessons, attendance, assignments, and engagement."
                onClick={() => {
                  setModalStatus({
                    isOpen: true,
                    content: <CreateClassroom />,
                    title: "Create Classroom",
                  });
                  handleAction("create_classroom");
                }}
              />
            </div>

            {/* Skip */}
            <div className="mt-10 flex justify-center">
              <button
                onClick={() => {
                  handleAction("skipped");
                  navigate("/");
                }}
                className="text-sm font-medium text-gray-500 hover:text-teal-600 transition-colors"
              >
                Skip for now
              </button>
            </div>
          </div>
        ) : (
          <p>An error occured</p>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

/* ---------- Reusable Card ---------- */

function ActionCard({ icon, title, description, onClick, primary = false }) {
  return (
    <div
      onClick={onClick}
      className={`
        cursor-pointer rounded-2xl border p-6 transition-all bg-white
        ${
          primary
            ? "border-teal-500 bg-teal-50  shadow-lg"
            : "border-gray-200 hover:border-teal-400"
        }
        hover:shadow-md
      `}
    >
      <div
        className={`
          mb-4 inline-flex size-12 items-center justify-center rounded-xl
          ${primary ? "bg-teal-600 text-white" : "bg-teal-100 text-teal-700 "}
        `}
      >
        {icon}
      </div>

      <h3 className="text-lg font-bold text-gray-900  mb-2">{title}</h3>

      <p className="text-sm text-gray-600  mb-6">{description}</p>

      <div className="flex items-center gap-2 text-sm font-semibold text-teal-600">
        Get started <ArrowRight className="size-4" />
      </div>
    </div>
  );
}
