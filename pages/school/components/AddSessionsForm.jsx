import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSessionsContext } from "../../../contexts/SessionsContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export function AddSessionsForm({ school, setSchoolProfiles }) {
  const [showNewSessionForm, setShowNewSessionForm] = useState(false);
  const [newSessionForm, setNewSessionForm] = useState({
    // name: "",
    start_year: "",
    end_year: "",
    // is_current:true,
    school: school.id,
  });
  const [btnDisabled, setBtnStatus] = useState(true);
  const [btn2Disabled, setBtn2Status] = useState(true);
  const { sessions, getSessions } = useSessionsContext();
  const { isLoading } = useLoadingContext();
  const [sessionsForm, setSessionsForm] = useState([]);
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();
  // const submitSessionsForm = async (e) => {
  //   e.preventDefault();
  //   setIsLoading(() => true);
  //   submitRequest({
  //     url: "/academy/schools",
  //     data: { sessions: sessionsForm, school_id: school.id },
  //     method: "PUT",
  //     setIsLoading,
  //     onSuccess: (response) => {
  //       setIsLoading(() => false);
  //       if (response["status"] == "success") {
  //         setSnackBarContext(() => ({
  //           isOpen: true,
  //           message: "Sessions added",
  //         }));
  //         setSchoolProfiles((_) => response.profiles);
  //         setModalStatus(() => ({
  //           isOpen: false,
  //           content: "",
  //           title: "",
  //         }));
  //       } else if (response["status"] == "error") {
  //         toastMessage("error", response["error"]);
  //       }
  //     },
  //     onError: (error) => {
  //       toastMessage("error", error.error);
  //       setIsLoading(() => false);
  //     },
  //   });
  // };
  const submitCreateSessionsForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/session",
      data: newSessionForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Session added",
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
    if (sessionsForm?.length) setBtnStatus(() => false);
    else setBtnStatus(() => true);
  }, [sessionsForm]);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(newSessionForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "") {
        emptyFields++;
      }
    });
    if (emptyFields) setBtn2Status(() => true);
    else setBtn2Status(() => false);
  }, [newSessionForm]);

  useEffect(() => {
    getSessions();
    setSessionsForm(() =>
      school.sessions.map((school_session) => school_session.id)
    );
  }, []);

  return (
    // showNewSessionForm ? (
    //   <div className="">
    //     <p
    //       className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
    //       onClick={() => setShowNewSessionForm((prev) => !prev)}
    //     >
    //       I want to choose form existing sessions
    //     </p>
    <form
      method="post"
      id="application-form"
      encType="multipart/form-data"
      className="mt-5"
      onSubmit={submitCreateSessionsForm}
    >
      <div className="">
        <div className="col-xl-12 mt-4 ">
          <Input
            type="number"
            label={"Start year"}
            value={newSessionForm.start_year}
            classStart
            Year=""
            placeholder={"Start year of session"}
            name="session_Start"
            required
            onChange={(value) => {
              setNewSessionForm((current) => ({
                ...current,
                start_year: value,
              }));
            }}
          />
        </div>
        <div className="col-xl-12 mt-4 ">
          <Input
            type="number"
            label={"End year"}
            value={newSessionForm.end_year}
            className=""
            placeholder={"Session end year"}
            name="term_end_year"
            onChange={(value) => {
              setNewSessionForm((current) => ({
                ...current,
                end_year: value,
              }));
            }}
          />
        </div>
        {/* <p className="text-gray-600 text-sm">
          Is this the current academic session?
          <Checkbox
            checked
            onChange={(e) => {
              setNewSessionForm((current) => ({
                ...current,
                is_current: e.target.checked ? true : false,
              }));
            }}
          />
        </p> */}
      </div>

      <p className=" mt-10 text-center flex justify-center">
        <Button
          disabled={btn2Disabled}
          className=""
          name="register"
          value="Register"
          text={"Add session"}
        />
      </p>
    </form>
    //     </div>
    //   ) : (
    //     <form
    //       method="post"
    //       id="application-form"
    //       encType="multipart/form-data"
    //       className="register"
    //       onSubmit={submitSessionsForm}
    //     >
    //       <div className="">
    //         <div className="col-xl-12 mt-4 ">
    //           <CustomSelect
    //             required
    //             multiple
    //             label={"Sessions"}
    //             name={"sessions"}
    //             id={"sessions"}
    //             title={"Select session(s)"}
    //             selected={sessionsForm}
    //             value={sessionsForm}
    //             options={sessions?.map((s) => ({
    //               value: s.id,
    //               title: s.name,
    //             }))}
    //             onChange={(value) => {
    //               setSessionsForm((current) => value);
    //             }}
    //           ></CustomSelect>
    //         </div>
    //         <p className=" mt-10 text-center">
    //           <Button
    //             // className=""
    //             disabled={btnDisabled}
    //             variant={"filled"}
    //             text={"Add sessions"}
    //           />
    //         </p>
    //         <p
    //           className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
    //           onClick={() => setShowNewSessionForm((prev) => !prev)}
    //         >
    //           The session that I want to add isn't listed
    //         </p>
    //       </div>
    //     </form>
    //   )
    // ) : (
    //   <CircularLoading />
  );
}

export default AddSessionsForm;
