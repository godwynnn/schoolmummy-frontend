import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export function AddDepartmentForm({ school, setSchoolProfiles }) {
  const [newDepartmentForm, setNewDepartmentForm] = useState({
    name: "",
    faculty: "",
    school: school.id,
  });
  const [btnDisabled, setBtnStatus] = useState(true);
  const { setModalStatus } = useModalContext();
  const { setIsLoading, isLoading } = useLoadingContext();

  const submitCreateDepartmentsForm = async (e) => {
    e.preventDefault();
    submitRequest({
      url: "/academy/department",
      data: newDepartmentForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success("Department added");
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
      onError: (response) => {
        toast.error(response.error || "An error occured");
      },
    });
  };

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(newDepartmentForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "") {
        emptyFields++;
      }
    });
    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [newDepartmentForm]);

  // useEffect(() => {
  //   setDepartmentsForm(() =>
  //     school.departments.map((school_department) => school_department.id)
  //   );
  // }, []);
  return (
    // showNewDepartmentForm ? (
    //   <div className="">
    //     <p
    //       className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
    //       onClick={() => setShowNewDepartmentForm((prev) => !prev)}
    //     >
    //       I want to choose form existing departments
    //     </p>
    <form
      method="post"
      id="application-form"
      encType="multipart/form-data"
      className="mt-5"
      onSubmit={submitCreateDepartmentsForm}
    >
      <div className="">
        <div className=" mt-4 ">
          <CustomSelect
            required
            label={"Faculty"}
            name={"faculty"}
            id={"faculty"}
            title={"Select faculty)"}
            value={newDepartmentForm.faculty}
            options={school.faculties?.map((f) => ({
              value: f.id,
              title: f.name,
            }))}
            onChange={(value) => {
              setNewDepartmentForm((current) => ({
                ...current,
                faculty: value,
              }));
            }}
          ></CustomSelect>
        </div>
        <div className=" mt-4 ">
          <Input
            required
            label={"Name"}
            name={"name"}
            id={"name"}
            type={"text"}
            value={newDepartmentForm.name}
            onChange={(value) => {
              setNewDepartmentForm((current) => ({
                ...current,
                name: value,
              }));
            }}
          />
        </div>
      </div>

      <p className=" mt-10 text-center flex justify-center">
        <Button
          disabled={btnDisabled || isLoading}
          className=""
          name="register"
          value="Register"
          text={"Add department"}
        />
      </p>
    </form>
  );
}
