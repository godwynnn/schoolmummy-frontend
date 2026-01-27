import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { MailPlus } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import { AddEditStudentForm } from "./components/AddEditStudentForm";
import InviteStudent from "./components/InviteStudent";

function AddStudent({ school, campus, getSchool }) {
  const { setModalStatus } = useModalContext();
  const [AddStudentForm, setAddStudentForm] = useState({
    first_name: "",
    last_name: "",
    // current_class: "",
    // mode: "",
    school: school.id,
    department: "",
    gender: "",
    avatar: "",
    campus_id: campus?.id,
    campus: campus?.id,
    guardian_phone_number: "",
    guardian_email: "",
    guardian_full_name: "",
    relationship_with_guardian: "",
    date_of_birth: "",
  });

  console.log(AddStudentForm);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);

  const { setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(AddStudentForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value && key) {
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
          setModalStatus({});
          getSchool();
          // navigate(
          //   `/sms/schools/${school?.id}/student/profile/${response.student_school_profile.id}`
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
  return school ? (
    <PageUpgradeWrapper
      element={
        <div className="flex flex-col">
          <div className="mb-4 justify-end flex">
            <Popover className={""}>
              <PopoverButton className="cursor-pointer  flex items-center justify-items-center outline-0">
                <Button className="" Icon={MailPlus} text={"Invite Student"} />
              </PopoverButton>
              <PopoverPanel
                transition
                className="overflow-y-auto overflow-hidden absolute z-10 max-w-[400px] shadow-xl bg-gray-100 border border-gray-200 flex-col mt-2 rounded-md flex right-7 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
              >
                <InviteStudent school={school} />
              </PopoverPanel>
            </Popover>
          </div>
          <div className=" w-full rounded-2xl flex-col flex items-center flex-1">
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
      plan={school.plan}
      limits={[
        { plan: "free", limit: 50 },
        { plan: "studentlite", limit: 50 },
        { plan: "family", limit: 50 },
        { plan: "businessgo", limit: -1 },
        { plan: "businessplus", limit: -1 },
        { plan: "premium", limit: -1 },
        { plan: "prime", limit: -1 },
      ]}
      used={school.student_school_profiles?.length}
    />
  ) : (
    <CircularLoading />
  );
}

export default AddStudent;
