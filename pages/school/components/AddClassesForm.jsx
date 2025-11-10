import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { UseClassesContext } from "../../../contexts/ClassesContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

function AddClassForm({ school, setSchoolProfiles }) {
  const [btnDisabled, setBtnStatus] = useState(true);
  const { classes, getClasses } = UseClassesContext();
  const { isLoading } = useLoadingContext();
  const [classForm, setClassForm] = useState(
    // school.classes.map((school_class) => school_class.id)
    {
      school: school?.id,
      name: "",
      index: "",
    }
  );
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();
  const submitClassForm = async (e) => {
    e.preventDefault();
    submitRequest({
      url: "/academy/add-class",
      data: classForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success(`${school?.academic_class_name || "Class"} added`);

          setSchoolProfiles((_) => response.profiles);
          setModalStatus(() => ({
            isOpen: false,
            content: "",
            title: "",
          }));
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      },
      onError: (error) => {
        toastMessage("error", error.error);
        setIsLoading(() => false);
      },
    });
  };
  useEffect(() => {
    let emptyFields = 0;
    Object.entries(classForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "") {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [classForm]);
  // useEffect(() => {
  //   getClasses();
  // }, []);

  return (
    <form
      method="post"
      id="application-form"
      encType="multipart/form-data"
      className="register"
      onSubmit={submitClassForm}
    >
      <div className="">
        <div className=" mt-4 ">
          <Input
            type="text"
            label={"Name"}
            value={classForm?.name}
            className=""
            name="name"
            required
            onChange={(value) => {
              setClassForm((current) => ({
                ...current,
                name: value,
              }));
            }}
          />
        </div>
        <div className=" mt-4 ">
          <Input
            type="number"
            label={"Index"}
            placeholder={'e.g 1 for grade 1, 2 for grade 2'}
            value={classForm?.index}
            className=""
            name="school_class"
            required
            onChange={(value) => {
              setClassForm((current) => ({
                ...current,
                index: value,
              }));
            }}
          />
        </div>
      </div>

      <p className=" mt-10 text-center">
        <Button
          disabled={btnDisabled || isLoading}
          variant={"filled"}
          text={`${school?.academic_class_name || "Class"}`}
        />
      </p>
    </form>
  );
}

export default AddClassForm;
