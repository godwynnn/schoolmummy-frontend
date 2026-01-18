import {
    Tab,
    TabPanel,
    Tabs,
    TabsBody,
    TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import Input from "../../components/Input";
import FileUpload from "../../components/InputFileUpload";
import TextArea from "../../components/TextArea";

import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";

export default function Branding() {
  const { sid: schoolId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "information";

  const [branding, setBranding] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ---------------- Fetch Branding ---------------- */
  useEffect(() => {
    if (!schoolId) return;

    submitRequest({
      url: `/schools/${schoolId}/branding/`,
      method: "GET",
      onSuccess: (res) => setBranding(res),
      onError: () => setBranding({}),
    });
  }, [schoolId]);

  const saveBranding = (payload) => {
    setLoading(true);

    submitRequest({
      url: `/schools/${schoolId}/branding/`,
      method: branding?.id ? "PUT" : "POST",
      data: payload,
      onSuccess: (res) => {
        setBranding(res);
        toastMessage("success", "Branding updated successfully");
      },
      onError: () => toastMessage("error", "Failed to save branding"),
      onFinally: () => setLoading(false),
    });
  };

  const handleTabChange = (value) => {
    setSearchParams({ tab: value });
  };

  if (branding === null) return <CircularLoading />;

  /* ---------------- Tabs ---------------- */

  const tabs = [
    {
      label: "Information",
      value: "information",
      content: (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveBranding(branding);
          }}
          className="space-y-4 max-w-xl"
        >
          <Input
            label="Email 1"
            value={branding.email_1 || ""}
            onChange={(e) =>
              setBranding({ ...branding, email_1: e.target.value })
            }
          />
          <Input
            label="Phone Number 1"
            value={branding.phone_number_1 || ""}
            onChange={(e) =>
              setBranding({ ...branding, phone_number_1: e.target.value })
            }
          />
          <TextArea
            label="About Us"
            value={branding.about_us || ""}
            onChange={(e) =>
              setBranding({ ...branding, about_us: e.target.value })
            }
          />
          <TextArea
            label="Mission"
            value={branding.mission || ""}
            onChange={(e) =>
              setBranding({ ...branding, mission: e.target.value })
            }
          />
          <TextArea
            label="Vision"
            value={branding.vision || ""}
            onChange={(e) =>
              setBranding({ ...branding, vision: e.target.value })
            }
          />

          <Button type="submit" loading={loading} text="Save Information" />
        </form>
      ),
    },

    {
      label: "Appearance",
      value: "appearance",
      content: (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveBranding(branding);
          }}
          className="space-y-4 max-w-xl"
        >
          <Input
            type="color"
            label="Primary Color"
            value={branding.primary_color || "#000000"}
            onChange={(e) =>
              setBranding({ ...branding, primary_color: e.target.value })
            }
          />
          <Input
            type="color"
            label="Secondary Color"
            value={branding.secondary_color || "#ffffff"}
            onChange={(e) =>
              setBranding({ ...branding, secondary_color: e.target.value })
            }
          />

          <FileUpload
            label="Logo"
            multiple={false}
            onUpload={(file) =>
              submitRequest({
                url: "/media/upload",
                method: "POST",
                data: {
                  model: "Branding",
                  object_id: branding.id,
                  field: "logo",
                  media: file,
                },
                onSuccess: () => toastMessage("success", "Logo updated"),
              })
            }
          />

          <Button type="submit" loading={loading} text="Save Appearance" />
        </form>
      ),
    },

    {
      label: "Facilities",
      value: "facilities",
      content: (
        <div className="space-y-4">
          <FileUpload
            label="Upload Facilities Media"
            multiple
            onUpload={(files) =>
              submitRequest({
                url: "/media/upload",
                method: "POST",
                data: {
                  model: "Branding",
                  object_id: branding.id,
                  field: "facilities",
                  media: files,
                },
                onSuccess: () =>
                  toastMessage("success", "Facilities updated"),
              })
            }
          />
        </div>
      ),
    },

    {
      label: "Gallery",
      value: "gallery",
      content: (
        <div className="space-y-4">
          <FileUpload
            label="Upload Gallery Media"
            multiple
            onUpload={(files) =>
              submitRequest({
                url: "/media/upload",
                method: "POST",
                data: {
                  model: "Branding",
                  object_id: branding.id,
                  field: "gallery",
                  media: files,
                },
                onSuccess: () => toastMessage("success", "Gallery updated"),
              })
            }
          />
        </div>
      ),
    },
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-semibold mb-1">School Branding</h1>
      <p className="text-sm text-gray-600 mb-6">
        Manage your school’s public identity and media
      </p>

      <Tabs value={activeTab}>
        <TabsHeader
          className="bg-transparent p-0 gap-6"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-teal-700 rounded-none",
          }}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              onClick={() => handleTabChange(tab.value)}
              className={`p-2 text-sm ${
                activeTab === tab.value ? "text-teal-700" : ""
              }`}
            >
              {tab.label}
            </Tab>
          ))}
        </TabsHeader>

        <TabsBody className="mt-6">
          {tabs.map((tab) => (
            <TabPanel key={tab.value} value={tab.value} className="p-2">
              {tab.content}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </div>
  );
}
