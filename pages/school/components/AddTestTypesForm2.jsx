import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { UseTestTypesContext } from "../../../contexts/TestTypesContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export default function AddTestTypesFormss({ school, setSchoolProfiles }) {
  const [btnDisabled, setBtnStatus] = useState(true);
  const { testTypes, getTestTypes } = UseTestTypesContext();
  const { isLoading } = useLoadingContext();
  const [testsForm, setTestsForm] = useState(
    school.tests.map((test) => test.id)
  );
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();
  const submitTestsForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/schools",
      data: { tests: testsForm, school_id: school.id },
      method: "PUT",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Tests added",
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
    if (testsForm?.length) setBtnStatus(() => false);
    else setBtnStatus(() => true);
  }, [testsForm]);

  useEffect(() => {
    getTestTypes();
  }, []);

  return (
    <form
      method="post"
      id="application-form"
      encType="multipart/form-data"
      className="register"
      onSubmit={submitTestsForm}
    >
      <div className="">
        <div className=" mt-4 ">
          <CustomSelect
            required
            multiple
            label={"Tests"}
            name={"tests"}
            id={"tests"}
            title={"Select test(s)"}
            selected={testsForm}
            value={testsForm}
            options={tests?.map((test) => ({
              value: test.id,
              title: test.name,
            }))}
            onChange={(value) => {
              setTestsForm((current) => value);
            }}
          ></CustomSelect>
        </div>
      </div>

      <p className=" mt-10 text-center">
        <Button
          // className=""
          disabled={btnDisabled || isLoading}
          variant={"filled"}
          text={"Add tests"}
        />
      </p>
    </form>
  );
}
