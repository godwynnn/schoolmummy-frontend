import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { useSubjectsContext } from "../../../contexts/SubjectsContext";
import { submitRequest } from "../../../utils/submitRequest";

function AddSubjectsForm({ school, getSchool }) {
  const [showNewSubjectForm, setShowNewSubjectForm] = useState(false);
  const [newSubjectForm, setNewSubjectForm] = useState({
    name: "",
    code: "",
    school_id: school.id,
  });
  const [btnDisabled, setBtnStatus] = useState(true);
  const [btn2Disabled, setBtn2Status] = useState(true);
  const { subjects, getSubjects } = useSubjectsContext();
  const { isLoading } = useLoadingContext();
  const [subjectsForm, setSubjectsForm] = useState([]);
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();
  const submitSubjectsForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/schools",
      data: { subjects: subjectsForm, school_id: school.id },
      method: "PUT",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
        toast.success("Subjects added");
          getSchool()
          setModalStatus(() => ({
            isOpen: false,
            content: "",
            title: "",
          }));
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (error) => {
        toast.error(error.error);
        setIsLoading(() => false);
      },
    });
  };
  const submitCreateSubjectsForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/create-subject",
      data: newSubjectForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
         toast.success("Subject added");
          getSchool();
          setModalStatus(() => ({
            isOpen: false,
            content: "",
            title: "",
          }));
        } else if (response["status"] == "error") {
          toast.error("error", response["error"]);
        }
      },
      onError: (error) => {
        toast.error(error.error);
        setIsLoading(() => false);
      },
    });
  };
  useEffect(() => {
    if (subjectsForm?.length) setBtnStatus(() => false);
    else setBtnStatus(() => true);
  }, [subjectsForm]);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(newSubjectForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "" && key != "code") {
        emptyFields++;
      }
    });
    if (emptyFields) setBtn2Status(() => true);
    else setBtn2Status(() => false);
  }, [newSubjectForm]);

  useEffect(() => {
    getSubjects();
    setSubjectsForm(() =>
      school.subjects.map((school_subject) => school_subject.id)
    );
  }, []);

  return subjects != null ? (
    showNewSubjectForm ? (
      <div className="">
        <p
          className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
          onClick={() => setShowNewSubjectForm((prev) => !prev)}
        >
          I want to choose form existing subjects
        </p>
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="mt-5"
          onSubmit={submitCreateSubjectsForm}
        >
          <div className="">
            <div className=" mt-4 ">
              <Input
                type="text"
                label={"Name"}
                value={newSubjectForm.name}
                className=""
                placeholder={"Name of subject"}
                name="subject_name"
                required
                onChange={(value) => {
                  setNewSubjectForm((current) => ({
                    ...current,
                    name: value,
                  }));
                }}
              />
            </div>
            <div className=" mt-4 ">
              <Input
                type="text"
                label={"Subject code"}
                value={newSubjectForm.code}
                className=""
                placeholder={"Subject code"}
                name="subject_code"
                onChange={(value) => {
                  setNewSubjectForm((current) => ({
                    ...current,
                    code: value,
                  }));
                }}
              />
            </div>
          </div>

          <p className=" mt-10 text-center flex justify-center">
            <Button
              disabled={btn2Disabled}
              className=""
              name="register"
              value="Register"
              text={"Add subject"}
            />
          </p>
        </form>
      </div>
    ) : (
      <form
        method="post"
        id="application-form"
        encType="multipart/form-data"
        className="register"
        onSubmit={submitSubjectsForm}
      >
        <div className="">
          <div className=" mt-4 ">
            <CustomSelect
              required
              multiple
              label={"Subjects"}
              name={"subjects"}
              id={"subjects"}
              title={"Select subject(s)"}
              selected={subjectsForm}
              value={subjectsForm}
              options={subjects?.map((s) => ({
                value: s.id,
                title: `${s.name} (${s.code})` ,
              }))}
              onChange={(value) => {
                setSubjectsForm((current) => value);
              }}
            ></CustomSelect>
          </div>
          <p className=" mt-10 text-center">
            <Button
              // className=""
              disabled={btnDisabled}
              variant={"filled"}
              text={"Add subjects"}
            />
          </p>
          <p
            className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
            onClick={() => setShowNewSubjectForm((prev) => !prev)}
          >
            The subject that I want to add isn't listed
          </p>
        </div>
      </form>
    )
  ) : (
    <CircularLoading />
  );
}

export default AddSubjectsForm;
