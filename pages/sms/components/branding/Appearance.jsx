import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import MediaForm from "../../../../components/MediaForm";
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
      hero_heading: branding.hero_heading || "",
      hero_sub_heading: branding.hero_sub_heading || "",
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
          <h4 className="text-lg font-medium">Primary Color</h4>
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
          <h4 className="text-lg font-medium">Secondary Color</h4>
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
        </div>
        <div className="space-y-1">
          <h4 className="text-lg font-medium">Hero Heading</h4>
          <p className="text-xs text-muted-foreground">
            This would be displaced on the Hero section of your website on
            SchoolMummy.
          </p>
          <div className="mt-3">
            <Input
              type="text"
              label={"Hero heading"}
              value={form.hero_heading}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  hero_heading: v,
                }))
              }
            />
          </div>
        </div>
        <div className="space-y-1">
          <h4 className="text-lg font-medium">Hero sub-heading</h4>
          <p className="text-xs text-muted-foreground">
            This would be displaced as a smaller text on the Hero section of your website on
            SchoolMummy under the hero heading.
          </p>
          <div className="mt-3">
            <Input
              type="text"
              label={"Hero sub-heading"}
              value={form.hero_sub_heading}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  hero_sub_heading: v,
                }))
              }
            />
          </div>
        </div>
        {/* Submit */}
        <div className="pt-2">
          <Button type="submit" loading={loading} text="Save Appearance" />
        </div>
      </form>

      {/* Logo Upload */}
      <div className="space-y-1 border-t border-gray-200 mt-10">
        <h4 className="text-lg font-medium">Logo</h4>
        <p className="text-xs text-muted-foreground">
          This is your logo. It helps people recognize your school across
          SchoolMummy.
        </p>
        <MediaForm
          multiple={false}
          accept=".jpg,.jpeg,.png,.svg"
          field={"logo"}
          model={"branding"}
          object={branding}
        />
      </div>
      {/* Logo Upload */}
      <div className="space-y-1 border-t border-gray-200 mt-10 pt-5">
        <h4 className="text-lg font-medium">Hero image</h4>
        <p className="text-xs text-muted-foreground">
          This is your Hero image. Showcase your school at a glance.
        </p>
        <MediaForm
          multiple={false}
          accept=".jpg,.jpeg,.png,.svg"
          field={"hero_image"}
          model={"branding"}
          object={branding}
        />
      </div>
    </div>
  );
}
