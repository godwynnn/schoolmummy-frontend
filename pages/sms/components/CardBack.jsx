import { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import { ENDPOINT } from "../../../utils/env";

export default function CardBack({ id, school }) {
  const [logoBase64, setLogoBase64] = useState(null);

  const loadImageAsBase64 = async (url) => {
    try {
      const res = await fetch(url, { mode: "cors" });
      const blob = await res.blob();
      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch {
      return null;
    }
  };

  useEffect(() => {
    if (school?.branding?.logo.file)
      loadImageAsBase64(ENDPOINT + school.branding?.logo.file).then(
        setLogoBase64,
      );
  }, [school?.branding?.logo.file]);

  return (
    <div
      id={id}
      className="flex flex-col items-center justify-center text-center rounded-md shadow-md border border-teal-700"
      style={{ width: "212px", height: "336px", backgroundColor: "#ffffff" }}
    >
      {logoBase64 ? (
        <img
          src={logoBase64}
          alt="School Logo"
          className="w-8 h-8 mb-1 object-contain"
        />
      ) : (
        <div className="w-8 h-8 rounded-full bg-gray-200 mb-1" />
      )}
      <p className="text-xs font-bold text-gray-800">{school?.name}</p>
      <p className="text-[10px] text-gray-600">{school?.address}</p>

      <div className="mt-4 bg-white p-1">
        <QRCode
          value={`https://schoolmummy.com/s/${school?.slug || school?.id}`}
          size={80}
          fgColor="#000000"
          bgColor="#ffffff"
        />
      </div>

      <p className="mt-4 text-[9px] text-gray-700 px-5">
        Property of {school?.name}. If found, please return to the school's
        administration office at {school.location}
      </p>
      <p className="mt-4 text-[8px] text-gray-700 px-3">
        <i> Powered by </i>{" "}
        <strong className="font-bold">SchoolMummy.com</strong>
      </p>
    </div>
  );
}
