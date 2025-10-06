import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { useTermsContext } from "../../../contexts/TermsContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export function AddTermsForm({ school, setSchoolProfiles }) {
  const [showNewTermForm, setShowNewTermForm] = useState(false);
  const [newTermForm, setNewTermForm] = useState({
    name: "",
    session:'',
    school_id: school.id,
  });
  const [btnDisabled, setBtnStatus] = useState(true);
  const [btn2Disabled, setBtn2Status] = useState(true);
  const { terms, getTerms } = useTermsContext();
  const { isLoading } = useLoadingContext();
  const [termsForm, setTermsForm] = useState([]);
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();
  const submitTermsForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/schools",
      data: { terms: termsForm, school_id: school.id },
      method: "PUT",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Terms added",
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
  const submitCreateTermsForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/create-term",
      data: newTermForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Term added",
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
    if (termsForm?.length) setBtnStatus(() => false);
    else setBtnStatus(() => true);
  }, [termsForm]);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(newTermForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "") {
        emptyFields++;
      }
    });
    if (emptyFields) setBtn2Status(() => true);
    else setBtn2Status(() => false);
  }, [newTermForm]);

  useEffect(() => {
    getTerms();
    setTermsForm(() =>
      school.terms.map((school_term) => school_term.id)
    );
  }, []);

  return terms != null ? (
    showNewTermForm ? (
      <div className="">
        <p
          className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
          onClick={() => setShowNewTermForm((prev) => !prev)}
        >
          I want to choose form existing terms
        </p>
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="mt-5"
          onSubmit={submitCreateTermsForm}
        >
          <div className="">
            <div className="col-xl-12 mt-4 ">
              <Input
                type="text"
                label={"Name"}
                value={newTermForm.name}
                className=""
                placeholder={"Name of term"}
                name="term_name"
                required
                onChange={(value) => {
                  setNewTermForm((current) => ({
                    ...current,
                    name: value,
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
              text={"Add term"}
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
        onSubmit={submitTermsForm}
      >
        <div className="">
          <div className="col-xl-12 mt-4 ">
            <CustomSelect
              required
              multiple
              label={"Terms"}
              name={"terms"}
              id={"terms"}
              title={"Select term(s)"}
              selected={termsForm}
              value={termsForm}
              options={terms?.map((s) => ({
                value: s.id,
                title: s.name,
              }))}
              onChange={(value) => {
                setTermsForm((current) => value);
              }}
            ></CustomSelect>
          </div>
          <p className=" mt-10 text-center">
            <Button
              // className=""
              disabled={btnDisabled}
              variant={"filled"}
              text={"Add terms"}
            />
          </p>
          <p
            className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
            onClick={() => setShowNewTermForm((prev) => !prev)}
          >
            The term that I want to add isn't listed
          </p>
        </div>
      </form>
    )
  ) : (
    <CircularLoading />
  );
}

export default AddTermsForm;
