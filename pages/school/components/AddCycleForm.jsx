import { Checkbox } from "@mui/material";
import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export function AddCycleForm({ school, setSchoolProfiles }) {
  const [showNewCycleForm, setShowNewCycleForm] = useState(false);
  const [newCycleForm, setNewCycleForm] = useState({
    // name: "",
    start_date: "",
    end_date: "",
    session: "",
    index: "",
    is_current:false,
    school: school.id,
  });
  const [btnDisabled, setBtnStatus] = useState(true);
  const [btn2Disabled, setBtn2Status] = useState(true);
  const { setModalStatus } = useModalContext();
  const { setIsLoading } = useLoadingContext();
  const { setSnackBarContext } = useSnackBarContext();
    const indexes = [
    {
      title: "First",
      value: "1",
    },
    {
      title: "Second",
      value: "2",
    },
    {
      title: "Third",
      value: "3",
    },
    {
      title: "Fourth",
      value: "4",
    },
    {
      title: "Fifth",
      value: "5",
    },
    {
      value: "Sixth",
      title: "6",
    },
  ];
  const submitCreateCyclesForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/cycle",
      data: newCycleForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Cycle added",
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
  // useEffect(() => {
  //   if (cyclesForm?.length) setBtnStatus(() => false);
  //   else setBtnStatus(() => true);
  // }, [cyclesForm]);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(newCycleForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "") {
        emptyFields++;
      }
    });
    if (emptyFields) setBtn2Status(() => true);
    else setBtn2Status(() => false);
  }, [newCycleForm]);

  // useEffect(() => {
  //   setCyclesForm(() =>
  //     school.cycles.map((school_cycle) => school_cycle.id)
  //   );
  // }, []);

  return (
    // showNewCycleForm ? (
    //   <div className="">
    //     <p
    //       className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
    //       onClick={() => setShowNewCycleForm((prev) => !prev)}
    //     >
    //       I want to choose form existing cycles
    //     </p>
    <form
      method="post"
      id="application-form"
      encType="multipart/form-data"
      className="mt-5"
      onSubmit={submitCreateCyclesForm}
    >
      <div className="">
        <div className=" mt-4 ">
          <CustomSelect
            required
            label={"Session"}
            name={"Session"}
            id={"Session"}
            title={"Select session)"}
            selected={newCycleForm.session}
            value={newCycleForm.session}
            options={school.sessions?.map((ss) => ({
              value: ss.id,
              title: ss.name,
            }))}
            onChange={(value) => {
              setNewCycleForm((current) => ({
                ...current,
                session: value,
              }));
            }}
          ></CustomSelect>
        </div>
        <div className=" mt-4 ">
          <Input
            required
            label={"Index (e.g 1 for first)"}
            name={"index"}
            id={"index"}
            type={'number'}
            value={newCycleForm.index}
            options={indexes}
            onChange={(value) => {
              setNewCycleForm((current) => ({
                ...current,
                index: value,
              }));
            }}
          />
        </div>
        <div className=" mt-4 ">
          <Input
            type="date"
            label={"Start Date"}
            value={newCycleForm.start_date}
            classStart
            placeholder={"Start date of cycle"}
            name="cycle_Start"
            required
            onChange={(value) => {
              setNewCycleForm((current) => ({
                ...current,
                start_date: value,
              }));
            }}
          />
        </div>
        <div className=" mt-4 ">
          <Input
            type="date"
            label={"End Date"}
            value={newCycleForm.end_date}
            className=""
            placeholder={"Cycle end date"}
            name="term_end_year"
            onChange={(value) => {
              setNewCycleForm((current) => ({
                ...current,
                end_date: value,
              }));
            }}
          />
        </div>
        <div className="text-gray-600 text-sm mt-4 flex items-center gap-2">
          <p>

          Is this the current academic cycle?
          </p>
          <Checkbox
            value = {newCycleForm.is_current}
            checked =  {newCycleForm.is_current}
            className=""
            onChange={(e) => {
              setNewCycleForm((current) => ({
                ...current,
                is_current: e.target.checked ? true : false,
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
          text={"Add cycle"}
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
    //       onSubmit={submitCyclesForm}
    //     >
    //       <div className="">
    //         <div className=" mt-4 ">
    //           <CustomSelect
    //             required
    //             multiple
    //             label={"Cycles"}
    //             name={"cycles"}
    //             id={"cycles"}
    //             title={"Select cycle(s)"}
    //             selected={cyclesForm}
    //             value={cyclesForm}
    //             options={cycles?.map((s) => ({
    //               value: s.id,
    //               title: s.name,
    //             }))}
    //             onChange={(value) => {
    //               setCyclesForm((current) => value);
    //             }}
    //           ></CustomSelect>
    //         </div>
    //         <p className=" mt-10 text-center">
    //           <Button
    //             // className=""
    //             disabled={btnDisabled}
    //             variant={"filled"}
    //             text={"Add cycles"}
    //           />
    //         </p>
    //         <p
    //           className="text-teal-600 text-sm text-center mt-10 cursor-pointer"
    //           onClick={() => setShowNewCycleForm((prev) => !prev)}
    //         >
    //           The cycle that I want to add isn't listed
    //         </p>
    //       </div>
    //     </form>
    //   )
    // ) : (
    //   <CircularLoading />
  );
}
