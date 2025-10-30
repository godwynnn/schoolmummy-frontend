import QRCode from "react-qr-code";
import { ENDPOINT } from "../../../utils/env";

export default function IdCard({ campus, school, user, role }) {
  return (
    <div
      className="relative flex flex-col items-center bg-white border border-gray-300 overflow-hidden shadow-lg"
      style={{
        width: "212px", // ~54mm
        height: "336px", // ~85.6mm
      }}
    >
      {/* Header */}
      <div className="w-full p-2 flex flex-col items-end text-right">
        <div className="w-fulll flex flex-col items-end">

        {school.logo ? (
          <img
            src={ENDPOINT + school.logo}
            alt="School Logo"
            className="w-8 h-8 bg-white mb-1 object-cover"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-white/30 mb-1" />
        )}
        <h2 className="text-[12px] font-bold text-gray-700 uppercase leading-3">
          Intellectual Giants Christian Academy
        </h2>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex flex-col items-center w-full p-0 mt-2">
        {/* Profile Image */}
        <div className="flex flex-col pl-6 z-20 w-full">
            <div
            className="w-28 items-center flex h-28 rounded-full justify-center border-white bg-white">
          <div
            className={`w-24 h-24 rounded-full bg-center bg-cover border-4 ${school.settings.primary_color ? `border[${school.settings.primary_color}`: 'border-teal-900'}`}
            style={{
              backgroundImage: `url(${ENDPOINT + user.avatar})`,
            }}
          ></div>
          </div>
        {/* <div className="bg-[${school.settings.primary_color ? school.settings.primary_color: 'bg-teal-900'}] p-2 w-full -mt-10 z-10 pt-12 rounded-md"> */}
          <div className=" flex flex-col mt-2 ">
            <p className="text-white uppercase text-sm leading-4 font-bold">
              {user.first_name}
            </p>
            <p className="text-white text-xs leading-4 font-semibold">
              {user.last_name}
            </p>
            <p className="text-white text-xs uppercase">{role}</p>
          </div>
        {/* </div> */}
          {/* <p className="text-gray-500 text-xs mt-1 text-center">
            {campus.name}
          </p> */}
        </div>

        {/* QR Code Section */}

      </div>

      <div className="flex flex-row justify-between w-full p-1 relative z-10 -mt-2">
        <div></div>

        {/* Footer Bar */}
        {/* <div className="w-full bg-teal-700 text-white text-center py-1 text-[10px] uppercase tracking-wider">
        {school.name.slice(0, 25)}
      </div> */}
        <div className="bg-white p-[2px]">
          <QRCode
            value={`${user.id}-${school.id}-${campus.id}`}
            size={65}
            fgColor="#000000"
            bgColor="#ffffff"
          />
        </div>
      </div>
      <div className={` ${school.settings.primary_color ? `bg[${school.settings.primary_color}`: 'bg-teal-900'} absolute bottom-12 -right-15 h-40 rotate-[-10deg] w-82 z-0 rounded-4xl`}></div>
      <div className="bg-white absolute bottom-5 right-0 h-10 w-82 z-0"></div>
    </div>
  );
}
