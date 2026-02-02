import { useState } from "react";
import toast from "react-hot-toast";

import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";

import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";

import { STAFF_ROLES } from "../../../utils/staffRoles";
import { submitRequest } from "../../../utils/submitRequest";

export default function InviteStaff({ school }) {
  const { setModalStatus } = useModalContext();
  const { setIsLoading, isLoading } = useLoadingContext();

  const [form, setForm] = useState({
    school_id: school.id,
    email: "",
    roles: "",
  });

  const submitInviteStaffForm = (e) => {
    e.preventDefault();
    setIsLoading(true);

    submitRequest({
      url: "/academy/staffs/invite",
      method: "POST",
      data: form,
      setIsLoading,
      onSuccess: (res) => {
        if (res.status === "success") {
          toast.success("Invitation sent");
          setModalStatus({ isOpen: false });
        } else if (res.error) {
          toast.error(res.error);
        }
      },
      onError: (res) => {
        toast.error(res?.error || "Couldn't send invite. Try again later");
      },
    });
  };

  return (
    <form
      onSubmit={submitInviteStaffForm}
      className="relative bg-white rounded-lg"
    >
      <p className="text-center p-3 bg-blue-50 rounded-xl">
        Invite a staff member to join{" "}
        <span className="font-semibold">{school.name}</span>
      </p>

      <div className="mt-8 space-y-6">
        <Input
          type="email"
          label="Staff Email Address"
          placeholder="Enter staff email address"
          value={form.email}
          onChange={(value) =>
            setForm((current) => ({
              ...current,
              email: value,
            }))
          }
        />

        <CustomSelect
          label="Staff Role"
          multiple
          placeholder="Select role"
          options={STAFF_ROLES}
          value={form.roles}
          onChange={(value) =>
            setForm((current) => ({
              ...current,
              roles: value,
            }))
          }
        />
      </div>

      <div className="text-center pt-8">
        <Button text="Send Invite" isLoading={isLoading} disabled={isLoading} />
      </div>
    </form>
  );
}
