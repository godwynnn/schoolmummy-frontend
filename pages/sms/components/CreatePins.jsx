import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { POST } from "../../../utils/request";
import toastMessage from "../../../utils/toast";


function CreatePins({ campus, setPins }) {
   const { setModalStatus } = useModalContext();
 
  const [createPinsForm, setCreatePinsForm] = useState({
    campus_id: campus?.id,
    school_id:campus?.school,
    number: "",
  });


  const [btnDisabled, setBtnDisabled] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

    useEffect(() => {
      let emptyFields = 0;
      Object.entries(createPinsForm).forEach((entry) => {
        const [key, value] = entry;
        if (!value) {
          emptyFields++;
        }
      });
  
      if (emptyFields) setBtnDisabled(() => true);
      else setBtnDisabled(() => false);
    }, [createPinsForm]);

  const submitCreatePinsForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    POST({
      url: "/academy/pins",
      body: createPinsForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "PIN(s) created successfully");
          setPins((_) => response.pins);
          setModalStatus(()=>({isOpen:false}))
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };


  return (
    <form
      onSubmit={submitCreatePinsForm}
      className="relative bg-white rounded-lg "
    >
      <div className="mt-3">
        <div className="">
          <label
            for="ca"
            title="Continuous Assessment"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            Number of PINS
          </label>
          <Input
          placeholder={'E.g 100'}
            type={"number"}
            value={createPinsForm?.number}
            onChange={(value) =>
              setCreatePinsForm((current) => ({ ...current, number: Number(value) }))
            }
          />
        </div>

      </div>

      <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b ">
        <Button text={"Create Pins"} disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default CreatePins;
