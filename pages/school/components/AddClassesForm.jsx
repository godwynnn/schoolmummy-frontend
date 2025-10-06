import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import { UseClassesContext } from "../../../contexts/ClassesContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

function AddClassesForm({ school, setSchoolProfiles }) {

  const [btnDisabled, setBtnStatus] = useState(true);
  const { classes, getClasses } = UseClassesContext();
  const { isLoading } = useLoadingContext();
  const [classesForm, setClassesForm] = useState(
    school.classes.map((school_class) => school_class.id)
  );
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();
  const submitClassesForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/schools",
      data: { classes: classesForm, school_id: school.id },
      method: "PUT",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Classes added",
          }));
          setSchoolProfiles((_) => response.profiles);
          setModalStatus(() => ({
            isOpen: false,
            content:'',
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
    if (classesForm?.length) setBtnStatus(() => false);
    else setBtnStatus(() => true);
  }, [classesForm]);
  useEffect(() => {
    getClasses();
  }, []);

  return (
    <form
      method="post"
      id="application-form"
      encType="multipart/form-data"
      className="register"
      onSubmit={submitClassesForm}
    >
      <div className="">
        <div className="col-xl-12 mt-4 ">
          <CustomSelect
            required
            multiple
            label={"Classes"}
            name={"classes"}
            id={"classes"}
            title={"Select class(es)"}
            selected={classesForm}
            value={classesForm}
            options={classes?.map((cls) => ({
              value: cls.id,
              title: cls.name,
            }))}
            onChange={(value) => {
              setClassesForm((current) => value);
            }}
          ></CustomSelect>
        </div>
      </div>

      <p className=" mt-10 text-center">
        <Button
          // className=""
          disabled={btnDisabled || isLoading}
          variant={"filled"}
          text={"Add classes"}
        />
      </p>
    </form>
  );
}

export default AddClassesForm;
