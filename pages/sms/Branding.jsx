import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";

import CircularLoading from "../../components/CircularLoading";

import { ArrowUpRightFromSquareIcon } from "lucide-react";
import CustomHorizontalTab from "../../components/CustomHorizontalTab";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import Appearance from "./components/branding/Appearance";
import Facilities from "./components/branding/Facilities";
import Gallery from "./components/branding/Gallery";
import Information from "./components/branding/Information";

export default function Branding() {
  const activeTab = "information";
  const { school, getSchool } = useOutletContext();

  const [branding, setBranding] = useState(null);
  const [loading, setLoading] = useState(false);
  /* ---------------- Fetch Branding ---------------- */
  useEffect(() => {
    submitRequest({
      url: `/academy/branding`,
      method: "GET",
      params: { school_id: school.id },
      onSuccess: (res) => setBranding(res.data),
      onError: () => setBranding(false),
    });
  }, []);

  const saveBranding = (payload) => {
    setLoading(true);

    submitRequest({
      url: `/academy/branding`,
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

  if (branding === null) return <CircularLoading />;

  /* ---------------- Tabs ---------------- */

  const tools = [
    {
      label: "Information",
      value: "information",
      content: (
        <Information
          branding={branding}
          saveBranding={saveBranding}
          setBranding={setBranding}
        />
      ),
    },

    {
      label: "Appearance",
      value: "appearance",
      content: (
        <Appearance
          branding={branding}
          saveBranding={saveBranding}
          setBranding={setBranding}
        />
      ),
    },

    {
      label: "Facilities",
      value: "facilities",
      content: <Facilities branding={branding} />,
    },

    {
      label: "Gallery",
      value: "gallery",
      content: <Gallery branding={branding} />,
    },
  ];

  return (
    <div className="">
      <div className="flex flex-wrap justify-between mb-10">
        <p className="text-lg font-semibold mb-1">Branding</p>
        <Link
          target="_blank"
          to={`/s/${school.slug}`}
          className="px-4 flex items-center justify-center hover:bg-teal-50 gap-2 font-medium rounded-full border-1 text-sm border-teal-600 text-teal-600 py-1"
        >
          <ArrowUpRightFromSquareIcon size={15} />
          View website{" "}
        </Link>
      </div>
      <CustomHorizontalTab
        tools={tools}
        defaultTab={"information"}
        title={"Branding"}
      />
    </div>
  );
}
