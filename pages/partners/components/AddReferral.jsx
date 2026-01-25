import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function AddReferral() {
  const { setModalStatus } = useModalContext();
  const [addReferral, setAddReferral] = useState({
    public_id: "",
  });

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { isLoading, setIsLoading } = useLoadingContext();

  const submitAddReferral = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/partners/referrals/activate",
      data: addReferral,
      setIsLoading,
      onSuccess: (res) => {
        if (res["status"] == "success") {
          toast.success("Referral added");
          setModalStatus(() => ({ isOpen: false }));
        } else if (res.error) {
          toast.error(res["error"]);
        }
      },
      onError: (res) => {
        toast.error(res.error || "An error occured");
      },
    });
  };

  return (
    <form
      onSubmit={submitAddReferral}
      className="relative bg-white rounded-lg p-5 "
    >
      <div className="">
        {/* <p className="text-center p-3 bg-blue-50 rounded-xl">
          You are about to invite a Student to join{" "}
          <span className="font-semibold">{school.name}</span>
        </p> */}
        <div className="">
          <Input
            value={addReferral?.public_id}
            label={"Referral's Account ID"}
            placeholder={"Enter Referral's 10 digits Account ID e.g 1234567890"}
            onChange={(value) =>
              setAddReferral((current) => ({
                ...current,
                public_id: value,
              }))
            }
          />
        </div>
      </div>

      <div className="text-center pt-6 ">
        <Button text={"Submit"} disabled={btnDisabled} />
      </div>
    </form>
  );
}
