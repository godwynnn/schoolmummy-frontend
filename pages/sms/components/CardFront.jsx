import { useEffect, useState } from "react";
import { ENDPOINT } from "../../../utils/env";
import CardHeader from "./CardHeader";
import CardInfo from "./CardInfo";
import CardPhoto from "./CardPhoto";
import CardQRCode from "./CardQRCode";

export default function CardFront({
  user,
  role,
  school,
  campus,
  primaryColor,
  secondaryColor,
  studentClass,
}) {
  const [avatarBase64, setAvatarBase64] = useState(null);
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
    if (user?.avatar)
      loadImageAsBase64(ENDPOINT + user.avatar).then(setAvatarBase64);
    if (school?.branding?.logo?.file)
      loadImageAsBase64(ENDPOINT + school.branding?.logo?.file).then(
        setLogoBase64,
      );
  }, [user?.avatar, school?.branding?.logo.file]);

  return (
    <div
      className={`relative flex flex-col items-center overflow-hidden shadow-md text-black rounded-md border border-teal-700`}
      style={{ width: "212px", height: "336px", backgroundColor: "#ffffff" }}
    >
      <CardHeader logoBase64={logoBase64} campus={campus} school={school} />
      <div className="flex flex-col items-start w-full pl-6 -mt-4 z-20 relative">
        <CardPhoto
          avatarBase64={avatarBase64}
          secondaryColor={secondaryColor}
          user={user}
        />
        <CardInfo user={user} role={role} />
      </div>
      <div className="flex justify-between w-full p-2 -mt-4 z-10 relative">
        <div className="pt-17 pl-5">
          <p className="text-lg leading-4 font-medium">{studentClass}</p>
        </div>
        <CardQRCode user={user} school={school} campus={campus} />
      </div>
      <div
        className="absolute bottom-15 -right-14 h-35 w-80 rounded-[2rem] z-0"
        style={{ backgroundColor: primaryColor }}
      />
      <svg
        className="absolute z-0 opacity-50 top-20 right-0 left-0 h-48 w-full bottom-15"
        viewBox="0 0 800 1600"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="wavePattern"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 20 Q20 0 40 20 T80 20"
              stroke="#000"
              strokeWidth="1"
              fill="none"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#wavePattern)" />
      </svg>
    </div>
  );
}
