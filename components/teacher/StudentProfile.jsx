import React from "react";
import LinkButton from "../LinkButton";
import { TrashIcon } from "@heroicons/react/24/outline";
import Button from "../Button";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function StudentProfile({ student }) {
  return (
    <>
      <div className="w-full">
        <div className="flex flex-row gap-2">
          <div>

          {student.passport_photograph ? (
            <img
              className="md:w-15 md:h-15 h-15 w-15 mx-auto rounded-full"
              src={ENDPOINT + student.passport_photograph}
              alt={student.user.first_name[0]}
            />
          ) : (
            <div className="md:w-15 md:h-15 h-15 w-15 rounded-full mx-auto bg-blue-50 items-center justify-center flex relative">
              <span className="text-3xl">{student?.first_name?student?.first_name[0]:'S'}</span>
            </div>
          )}
          </div>
          <div className="flex flex-col">

          <h2 className="sm:text-xl font-semibold">
            {" "}
            {student?.user?.first_name} {student?.user?.last_name}
          </h2>
          <p className="text-gray-600">
            {student.current_class?.section.name} {student.current_class?.index}
          </p>
          </div>
        </div>
        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize bg-gray-50 mt-10">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-lg text-blue-600">
              Personal Information
            </p>{" "}
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Gender:</p> <p>{student?.gender}</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Mode:</p> <p>{student?.mode}</p>
          </div>
          <div>

          <LinkButton
            to={`/sms/admin/student/profile/edit/${student.id}`}
            text={"Edit Student Profile"}
          />
          </div>
        </div>
        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize mt-5 bg-gray-50">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-lg text-red-600">Security</p>{" "}
          </div>

          <div className="">
            <p className="flex flex-col gap-2">
              <span className="font-semibold"> Password</span>{" "}
              <span>{student?.password}</span>
              {/* <LinkButton
                to={`/profile/password/change`}
                text={"Change Password"}
                className={"py-1"}
              /> */}
            </p>
          </div>
          
            <div className="mt-5">
              <p className="flex flex-col gap-2">
                <span className="font-semibold"> SIDN:</span>
                <span className="lowercase"> {student?.sidn}</span>
               
              </p>
            </div>
          
          {/* {student?.user.email?.startsWith(student?.user.username) && (
            <div className="mt-5">
              <p className="flex flex-col gap-2">
                <span className="font-semibold"> Email:</span>
                <span className="lowercase"> {student?.user.email}</span>
                <LinkButton
                to={`/profile/email/change`}
                text={"Change Email"}
                className={"py-1"}
              /> 
              </p>
            </div>
          )} */}
        </div>

        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize mt-5 bg-gray-50">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-lg text-gray-600">Account</p>{" "}
          </div>

          <div className="flex flex-wrap mt-10">
            <Button
              icon={<TrashIcon width={15} />}
              className={
                "hover:bg-red-500 bg-transparent text-red-500 border-2 border-red-500"
              }
              textColor={"hover:text-white text-red-500"}
              text={"Remove Student Account"}
            ></Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default StudentProfile;
