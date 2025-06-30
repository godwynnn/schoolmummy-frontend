import React from "react";
import LinkButton from "../LinkButton";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;


function StudentProfile({student}) {
  return (
    <>
    <div className="w-full">

      <img
        className="md:w-32 md:h-32 h-20 w-20 rounded-full mx-auto"
        src={ENDPOINT + student.passport_photograph}
        alt="Profile picture"
      />
      <h2 className="text-center sm:text-2xl font-semibold mt-3">
        {" "}
        {student.user.first_name} {student.user.last_name}
      </h2>
      <p className="text-center text-gray-600 mt-1">
        {" "}
        {student.current_class?.section.name} {student.current_class?.index}
      </p>
      <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize bg-gray-50">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold text-lg text-blue-600">Personal Information</p>{" "}
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Gender:</p> <p>{student?.gender}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Mode:</p> <p>{student?.mode}</p>
        </div>
        <LinkButton to={`/admin/sms/student/profile/edit/${student.id}`} text={"Edit Student Profile"} />
      </div>
    </div>
    </>
  );
}

export default StudentProfile;
