import CardHeader from "./CardHeader";
import CardInfo from "./CardInfo";
import CardPhoto from "./CardPhoto";
import CardQRCode from "./CardQRCode";

export default function CardFront({
  user,
  role,
  school,
  campus,
  avatarBase64,
  logoBase64,
  primaryColor,
  studentClass
}) {
  return (
    <div
      className="relative flex flex-col items-center overflow-hidden shadow-md text-teal-800 rounded-md border border-transparent"
      style={{ width: "212px", height: "336px", backgroundColor: "#ffffff" }}
    >
      <CardHeader logoBase64={logoBase64} campus={campus} school={school} />
      <div className="flex flex-col items-start w-full pl-6 mt-3 z-20 relative">
        <CardPhoto
          avatarBase64={avatarBase64}
          primaryColor={primaryColor}
          user={user}
        />
        <CardInfo user={user} role={role} />
      </div>
      <div className="flex justify-between w-full p-2 -mt-2 z-10 relative">
  
        <div className="pt-7 pl-5">
          <p className="text-lg leading-4">{studentClass}</p>
        </div>
        <CardQRCode user={user} school={school} campus={campus} />
      </div>
      <div
        className="absolute bottom-15 -right-14 h-35 w-80 rounded-[2rem] z-0"
        style={{ backgroundColor: primaryColor }}
      />
      <img
        src="/images/wave3.png"
        alt=""
        className="absolute z-0 opacity-20 right-0 left-0 h-full w-full bottom-15"
      />
    </div>
  );
}
