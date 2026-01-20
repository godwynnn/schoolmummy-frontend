import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useOutletContext } from "react-router-dom";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { submitRequest } from "../../../../utils/submitRequest";

export default function Information({ branding, setBranding }) {
    const {school} = useOutletContext()
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  /**
   * Sync incoming branding → local form state
   */
  useEffect(() => {
    if (branding) {
      setForm({
        email_1: branding.email_1 || "",
        phone_number_1: branding.phone_number_1 || "",
        phone_number_2: branding.phone_number_2 || "",
        phone_number_3: branding.phone_number_3 || "",
        about_us: branding.about_us || "",
        mission: branding.mission || "",
        vision: branding.vision || "",
        school_id:school.id,
      });
    }
  }, [branding]);

  /**
   * Submit handler
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    submitRequest({
      url: "/academy/branding",
      method: branding ? "PUT" :"POST",
      data: form,
      setIsLoading: setLoading,
      onSuccess: (res) => {
        setBranding(res.data || form);
        toast.success("Saved");
      },
      onError: (err) => {
        toast.error(err?.message || "Failed to save brand information");
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <Input
        label="Email 1"
        type={'email'}
        value={form.email_1}
        onChange={(value) =>
          setForm((prev) => ({ ...prev, email_1: value }))
        }
      />

      <Input
        label="Phone Number 1"
        type={'tel'}
        value={form.phone_number_1}
        onChange={(value) =>
          setForm((prev) => ({ ...prev, phone_number_1: value }))
        }
      />
      <Input
        label="Phone Number 2"
        type={'tel'}
        value={form.phone_number_2}
        onChange={(value) =>
          setForm((prev) => ({ ...prev, phone_number_2: value }))
        }
      />
      <Input
        label="Phone Number 3"
        type={'tel'}
        value={form.phone_number_3}
        onChange={(value) =>
          setForm((prev) => ({ ...prev, phone_number_3: value }))
        }
      />

      <Input
        type="textarea"
        label="About Us"
        value={form.about_us}
        onChange={(value) =>
          setForm((prev) => ({ ...prev, about_us: value }))
        }
      />

      <Input
        type="textarea"
        label="Mission"
        value={form.mission}
        onChange={(value) =>
          setForm((prev) => ({ ...prev, mission: value }))
        }
      />

      <Input
        type="textarea"
        label="Vision"
        value={form.vision}
        onChange={(value) =>
          setForm((prev) => ({ ...prev, vision: value }))
        }
      />

      <Button
        type="submit"
        loading={loading}
        text="Save Information"
      />
    </form>
  );
}
