import { useState } from "react";
import toast from "react-hot-toast";

import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";

import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";

import { STAFF_ROLES } from "../../../utils/staffRoles";
import { submitRequest } from "../../../utils/submitRequest";

export default function EditStaffForm({ school, getSchool, staff }) {
  const { setModalStatus } = useModalContext();
  const { setIsLoading, isLoading } = useLoadingContext();

  const [form, setForm] = useState({
    school_id: school.id,
    roles: staff.roles.map((role) => role.code),
    staff_id: staff.id,
    is_active: staff.is_active ? 1 : 0,
  });

  const submitEditStaffForm = (e) => {
    e.preventDefault();
    setIsLoading(true);

    submitRequest({
      url: "/academy/staffs/update",
      method: "PUT",
      data: form,
      setIsLoading,
      onSuccess: (res) => {
        if (res.status === "success") {
          getSchool();
          toast.success("Staff updated");
          setModalStatus({ isOpen: false });
        } else if (res.error) {
          toast.error(res.error);
        }
      },
      onError: (res) => {
        console.log(res);
        toast.error(res?.error || "Couldn't edit staff. Try again later");
      },
    });
  };

  return (
    <form
      onSubmit={submitEditStaffForm}
      className="relative bg-white rounded-lg"
    >
      <p className="text-center p-3 bg-blue-50 rounded-xl">
        You are editing{" "}
        <span className="font-semibold">
          {staff.user.first_name} {staff.user.first_name}
        </span>
      </p>

      <div className="mt-8 space-y-6">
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
        <Button text="Submit" isLoading={isLoading} disabled={isLoading} />
      </div>
    </form>
  );
}
