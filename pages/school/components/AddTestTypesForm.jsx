import { Checkbox } from "@mui/material";
import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { UseTestTypesContext } from "../../../contexts/TestTypesContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

function AddTestTypesForm({ school, setSchoolProfiles }) {
  const [showNewTestTypeForm, setShowNewTestTypeForm] = useState(false);
  const [newTestTypeForm, setNewTestTypeForm] = useState({
    name: "",
    code: "",
    school: school.id,
    is_graded: true,
    show_on_report: true,
  });
  const [btnDisabled, setBtnStatus] = useState(true);
  const [btn2Disabled, setBtn2Status] = useState(true);
  const { testTypes, getTestTypes } = UseTestTypesContext();
  const { isLoading } = useLoadingContext();
  const [testTypeForm, setTestTypesForm] = useState([]);
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();
  const submitTestTypesForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/schools",
      data: { test_types: testTypeForm, school_id: school.id },
      method: "PUT",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "TestTypes added",
          }));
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
  const submitCreateTestTypesForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/school-test-types",
      data: newTestTypeForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Test type added",
          }));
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
    if (testTypeForm?.length) setBtnStatus(() => false);
    else setBtnStatus(() => true);
  }, [testTypeForm]);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(newTestTypeForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "" && key != "code") {
        emptyFields++;
      }
    });
    if (emptyFields) setBtn2Status(() => true);
    else setBtn2Status(() => false);
  }, [newTestTypeForm]);

  useEffect(() => {
    // getTestTypes();
    setTestTypesForm(() => school.test_types?.map((type) => type.id));
  }, []);

  return testTypes != null ? (
    showNewTestTypeForm ? (
      <div className="">
        <p
          className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
          onClick={() => setShowNewTestTypeForm((prev) => !prev)}
        >
          I want to choose form existing types
        </p>
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="mt-5"
          onSubmit={submitCreateTestTypesForm}
        >
          <div className="">
            <div className=" mt-4 ">
              <Input
                type="text"
                label={"Name"}
                value={newTestTypeForm.name}
                className=""
                placeholder={"Name of test Type"}
                name="testtype_name"
                required
                onChange={(value) => {
                  setNewTestTypeForm((current) => ({
                    ...current,
                    name: value,
                  }));
                }}
              />
            </div>
            <div className=" mt-4 ">
              <Input
                type="text"
                label={"Test Type code (e.g MTE for Mid-term exam)"}
                value={newTestTypeForm.code}
                max_char={4}
                className=""
                placeholder={"Test type code. (e.g MTE for Mid-term exam)"}
                name="testtype_code"
                onChange={(value) => {
                  setNewTestTypeForm((current) => ({
                    ...current,
                    code: value,
                  }));
                }}
              />
            </div>
            <div className="text-gray-600 text-sm mt-4 flex items-center gap-2">
              <p>Is this test graded?</p>
              <Checkbox
                value={newTestTypeForm.is_graded}
                checked={newTestTypeForm.is_graded}
                className=""
                onChange={(e) => {
                  setNewTestTypeForm((current) => ({
                    ...current,
                    is_graded: e.target.checked ? true : false,
                  }));
                }}
              />
            </div>
            <div className="text-gray-600 text-sm mt-4 flex items-center gap-2">
              <p>Should this test show on students' reports?</p>
              <Checkbox
                value={newTestTypeForm.show_on_report}
                checked={newTestTypeForm.show_on_report}
                className=""
                onChange={(e) => {
                  setNewTestTypeForm((current) => ({
                    ...current,
                    show_on_report: e.target.checked ? true : false,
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
              text={"Add test type"}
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
        onSubmit={submitTestTypesForm}
      >
        <div className="">
          <div className=" mt-4 ">
            <CustomSelect
              required
              multiple
              label={"Test Types"}
              name={"testTypes"}
              id={"testTypes"}
              title={"Select test type(s)"}
              selected={testTypeForm}
              value={testTypeForm}
              options={school.test_types?.map((tp) => ({
                value: tp.id,
                title: tp.name,
              }))}
              onChange={(value) => {
                setTestTypesForm((current) => value);
              }}
            ></CustomSelect>
          </div>
          <p className=" mt-10 text-center">
            <Button
              // className=""
              disabled={btnDisabled}
              variant={"filled"}
              text={"Add test types"}
            />
          </p>
          <p
            className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
            onClick={() => setShowNewTestTypeForm((prev) => !prev)}
          >
            The test type that I want to add isn't listed
          </p>
        </div>
      </form>
    )
  ) : (
    <CircularLoading />
  );
}

export default AddTestTypesForm;
