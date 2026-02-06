import { useEffect, useState } from "react";
import { ENDPOINT } from "../../../utils/env";
import CardHeader from "../../sms/components/CardHeader";
import CardInfo from "../../sms/components/CardInfo";
import CardPhoto from "../../sms/components/CardPhoto";
import CardQRCode from "../../sms/components/CardQRCode";

export default function ParentCardFront({ user, role }) {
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
    loadImageAsBase64("/images/logo.png").then(setLogoBase64);
  }, [user?.avatar]);

  return (
    <div className="flex items-center justify-center">
      <div
        className={`relative flex flex-col items-center overflow-hidden shadow-md text-black rounded-md border border-sky-900`}
        style={{ width: "212px", height: "336px", backgroundColor: "#ffffff" }}
      >
        <div className="flex flex-col items-start mt-2 w-full pl-6 z-20 relative">
          <CardHeader logoBase64={logoBase64} />
          <CardPhoto
            avatarBase64={avatarBase64}
            secondaryColor={"#00343d"}
            user={user}
          />
          <CardInfo user={user} />
        </div>
        <div className="flex justify-between w-full p-2 -mt-2 z-10 relative">
          <div className="pt-17 pl-5">
            <p className="text-lg leading-4 font-medium">{role}</p>
          </div>
          <CardQRCode user={user} />
        </div>
        <div
          className="absolute bottom-15 -right-14 h-35 w-80 rounded-[2rem] z-0"
          style={{ backgroundColor: "#00343d" }}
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
    </div>
  );
}
