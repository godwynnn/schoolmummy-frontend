import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import MediaForm from "../../../../components/MediaForm";
import { ENDPOINT } from "../../../../utils/env";
import { submitRequest } from "../../../../utils/submitRequest";

export default function Appearance({ branding, setBranding }) {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);
  /**
   * Sync branding → local form state
   */
  useEffect(() => {
    if (!branding) return;

    setForm({
      primary_color: branding.primary_color || "#000000",
      secondary_color: branding.secondary_color || "#ffffff",
      school_id: branding.school,
    });
  }, [branding]);

  /**
   * Submit handler
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    submitRequest({
      url: "/academy/branding",
      method: branding ? "PUT" : "POST",
      data: form,
      asJson: false, // required for file upload
      setIsLoading: setLoading,
      onSuccess: (res) => {
        setBranding(res.data || branding);
        toast.success("Saved");
      },
      onError: (err) => {
        toast.error(err?.message || "Failed to save appearance settings");
      },
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
        {/* Primary Color */}
        <div className="space-y-1">
          <h4 className="text-sm font-medium">Primary Color</h4>
          <p className="text-xs text-muted-foreground">
            This color represents your brand and is used across buttons,
            highlights, and key interface elements.
          </p>
          <div className="mt-3">
            <Input
              label={"Primary color"}
              type="color"
              value={form.primary_color}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  primary_color: v,
                }))
              }
            />
          </div>
        </div>

        {/* Secondary Color */}
        <div className="space-y-1">
          <h4 className="text-sm font-medium">Secondary Color</h4>
          <p className="text-xs text-muted-foreground">
            This color complements your primary color and is used for
            backgrounds and supporting UI elements.
          </p>
          <div className="mt-3">
            <Input
              type="color"
              label={"Secondary color"}
              value={form.secondary_color}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  secondary_color: v,
                }))
              }
            />
          </div>

          {/* Submit */}
          <div className="pt-2">
            <Button type="submit" loading={loading} text="Save Appearance" />
          </div>
        </div>
      </form>

      {/* Logo Upload */}
      <div className="space-y-1 border-t border-gray-200 mt-10">
        <h4 className="text-sm font-medium">Logo</h4>
        <p className="text-xs text-muted-foreground">
          This is your logo. It helps people recognize your school across
          SchoolMummy.
        </p>
        <img
          className="w-12 h-12 rounded-full "
          src={ENDPOINT + branding?.logo}
        />
        <MediaForm
          multiple={false}
          accept=".jpg,.jpeg,.png,.svg"
          field={"logo"}
          model={"branding"}
          object={branding}
        />
      </div>
    </div>
  );
}
