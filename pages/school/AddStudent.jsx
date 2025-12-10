import { Dropdown } from "flowbite-react";
import { MailPlus } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import { useSchoolsContext } from "../../contexts/business/school/schoolsContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import { AddEditStudentForm } from "./components/AddEditStudentForm";
import InviteStudent from "./components/InviteStudent";

function AddStudent({ school }) {
  const { setSchools } = useSchoolsContext();
  const [campus, setCampus] = useState(false);
  const { setModalStatus } = useModalContext();
  const { plan } = usePlanContext();

  const [AddStudentForm, setAddStudentForm] = useState({
    first_name: "",
    last_name: "",
    // current_class: "",
    // mode: "",
    school: school.id,
    gender: "",
    avatar: "",
    // campus_id: campusId,
  });

  // useEffect(() => {
  //   if (schools) {
  //     setSchool((_) =>
  //       schools.find((profile) => profile?.id == schoolId)
  //     );
  //   }
  // }, [school, schools]);

  // useEffect(() => {
  //   if (school) {
  //     setCampus(
  //       (_) => school.campuses?.filter((campus) => campus.id == campusId)[0]
  //     );
  //     setAddStudentForm((current) => ({
  //       ...current,
  //       campus: campus?.id,
  //     }));
  //   }
  // }, [school, schools, campus, campusId]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);

  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(AddStudentForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [AddStudentForm]);

  const submitAddStudentForm = async (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    submitRequest({
      url: "/academy/students",
      data: AddStudentForm,
      method: "POST",
      asJson: false,
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success("Student added");

          setSchools((current) => response.profiles);
          // navigate(
          //   `/business/school/${school?.id}/student/profile/${response.student_school_profile.id}`
          // );
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      },
      onError: (response) => {
        toastMessage("error", response.error);
        setIsLoading(() => false);
      },
    });
  };

  document.title = `Add Student - SchoolMummy`;
  return campus || school ? (
    <PageUpgradeWrapper
      element={
        <div className="flex flex-col">
          <div className="mb-4 justify-end flex">
            <Dropdown
              label={
                <Button className="" Icon={MailPlus} text={"Invite Student"} />
              }
              arrowIcon={false}
              inline
            >
              <InviteStudent school={school} />
            </Dropdown>
          </div>
          <div
            className=" w-full rounded-2xl flex-col flex items-center flex-1"
            // style={{
            //   maxWidth: "550px",
            // }}
          >
            {/* <p className="text-center text-2xl font-semibold mt-5">
              Add Student
            </p> */}

            <div className="w-full">
              <AddEditStudentForm
                school={school}
                campus={campus}
                form={AddStudentForm}
                setForm={setAddStudentForm}
                onSubmit={submitAddStudentForm}
              />
            </div>
          </div>
        </div>
      }
      text={"Upgrade now to add more students"}
      plans={[
        { name: "free", limit: 100 },
        { name: "basic", limit: -1 },
        { name: "premium", limit: -1 },
      ]}
      used={school.students?.length}
      plan={plan}
    />
  ) : (
    <CircularLoading />
  );
}

export default AddStudent;
