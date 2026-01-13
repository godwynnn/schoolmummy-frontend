import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { ENDPOINT } from "../../utils/env";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

export default function AssignStudentClass({
  studentSchoolProfile,
  school,
  getSchool,
}) {
  const [assignClassForm, setAssignClassForm] = useState({
    // campus_id: "",
    class_id: "",
    student_id: studentSchoolProfile.user.id,
    school_id: school.id,
  });
  const { setModalStatus } = useModalContext();

  useEffect(() => {
    if (studentSchoolProfile) {
      setAssignClassForm((current) => ({
        ...current,
        class_id: studentSchoolProfile.class_profile?.school_class?.id,
      }));
    }
  }, [studentSchoolProfile]);

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(assignClassForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [assignClassForm]);

  const submitAssignClassForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    POST({
      url: "/academy/student/assign-class",
      body: assignClassForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success("Class assigned successfully");
          getSchool();
          setModalStatus(false);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };
  return (
    <div className="w-full">
      {studentSchoolProfile && school ? (
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="register"
          onSubmit={submitAssignClassForm}
        >
          <div className="">
            <div className="w-full">
              {studentSchoolProfile.user.avatar ? (
                <img
                  className="md:w-24 md:h-24 h-20 w-20 mx-auto rounded-full"
                  src={ENDPOINT + studentSchoolProfile.user.avatar}
                  alt={studentSchoolProfile.user.first_name}
                />
              ) : (
                <div className="md:w-20 md:h-20 h-16 w-16 rounded-full mx-auto bg-green-200 items-center justify-center flex">
                  <span className="text-4xl">
                    {studentSchoolProfile?.user?.first_name[0]}
                  </span>
                </div>
              )}

              <h2 className="text-center sm:text-2xl font-semibold mt-3">
                {" "}
                {studentSchoolProfile.user.first_name}{" "}
                {studentSchoolProfile.user.last_name}
              </h2>
            </div>

            <div className="mt-4 ">
              <CustomSelect
                label={"Select Class*"}
                name={"classes"}
                // selected={campus.sections.split("|")}
                id={"classes"}
                title={"Select classes"}
                options={school.classes.map((cls) => ({
                  title: cls.name,
                  value: cls.id,
                }))}
                value={assignClassForm.class_id}
                selected={assignClassForm.class_id}
                onChange={(value) =>
                  setAssignClassForm((current) => ({
                    ...current,
                    class_id: value,
                  }))
                }
              ></CustomSelect>
            </div>
          </div>

          <p className=" mt-10 text-center">
            <Button
              disabled={submitBtnDisabled}
              className=""
              name="register"
              value="Register"
              text={"Submit"}
            />
          </p>
        </form>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}
