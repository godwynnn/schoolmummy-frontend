import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useOutletContext } from "react-router-dom";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export default function AddFacultyForm() {
    const { school, getSchool } = useOutletContext();
  
  const [btnDisabled, setBtnStatus] = useState(true);
  const [facultyForm, setFacultyForm] = useState(
    // school.classes.map((school_class) => school_class.id)
    {
      school: school?.id,
      name: "",
    }
  );
  const { setModalStatus } = useModalContext();

  const { setIsLoading, isLoading } = useLoadingContext();

  const submitFacultyForm = async (e) => {
    e.preventDefault();
    submitRequest({
      url: "/academy/faculty",
      data: facultyForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success(`Faculty added`);

          getSchool();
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
    Object.entries(facultyForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "") {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [facultyForm]);
  // useEffect(() => {
  //   getClasses();
  // }, []);

  return (
    <form
      method="post"
      id="application-form"
      encType="multipart/form-data"
      className="register"
      onSubmit={submitFacultyForm}
    >
      <div className="">
        <div className=" mt-4 ">
          <Input
            type="text"
            label={"Name"}
            value={facultyForm?.name}
            className=""
            name="name"
            required
            onChange={(value) => {
              setFacultyForm((current) => ({
                ...current,
                name: value,
              }));
            }}
          />
        </div>
      </div>

      <p className=" mt-10 text-center">
        <Button
          disabled={btnDisabled || isLoading}
          variant={"filled"}
          text={`Add faculty`}
        />
      </p>
    </form>
  );
}
