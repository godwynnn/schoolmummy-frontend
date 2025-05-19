import React from "react";
import ResultScore from "./student/ResultScore";
import ResultAttendance from "./student/ResultAttendance";
import { ENDPOINT } from "../utils/env";

function Report({ report, student, school }) {
  return (
    <div className="relative ">
      <div className="flex flex-col items-center">
        <img
          src={`${ENDPOINT + school.logo}`}
          alt=""
          style={{ width: "40px" }}
        />
        <p className="text-gray font-semibold">{school.name}</p>
        <p>{school.location}</p>
      </div>
      <div className="px-5 mt-5 flex flex-row w-full">
        <div className="w-[50%]">
          <p className="font-semibold">Name:</p>
          <p className=" font-18">
            {student.first_name} {student.last_name}
          </p>
        </div>
        <div className="w-[50%]">
          <p className="font-semibold">Class:</p>
          <p className="font-18">
            {report.class.section.name} {report.class.index}
          </p>
        </div>

        <div className="w-[50%]">
          <p className="font-semibold">Term:</p>
          <p className="font-18">{report.term.name}</p>
        </div>
        <div className="w-[50%]">
          <p className="font-semibold">Session: </p>
          <p className="font-18">
            {report.term.session.start_year}/{report.term.session.end_year}
          </p>
        </div>
      </div>

      <div className="w-full">
        <div className="w-full m-0 bg-gray-100  mt-5">
          <table className="text-gray-800 bg-gray-50 p-1 text-center border w-full">
            <thead className="text-gray-800 bg-gray-300 p-1">
              <tr>
                {" "}
                <th className="p-1 border">SUBJECT</th>
                <th className="p-1 border">CA</th>
                <th className="p-1 border">TEST</th>
                <th className="p-1 border">MT-P</th>
                <th className="p-1 border">MT-E</th>
                <th className="p-1 border">EXAM</th>
                <th className="p-1 border">TOTAL</th>
                <th className="p-1 border">GRADE</th>
              </tr>
            </thead>
            <tbody className="">
              {report?.scores?.map((score, index) => (
                <ResultScore score={score} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="w-full mt-5">
        <div className="flex flex-row justify-between">
          <div className="m-0  border-bottom">
            <ResultAttendance />
          </div>
          <div className="m-0  border-bottom">
            <ResultAttendance />
          </div>
        </div>

        <div className="uk-child-width-expand m-0  mt-2">
          <div className="col-12 p-1 py-1 m-0 uk-position-relative  bg-4">
            <p className="font-semibold font-sm-14  ">TEACHER'S FEEDBACK</p>
          </div>
          <div className="uk-width-1-1 bg-light p-2 ">
            <p> Some feedback</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center mt-10">
        <div className="flex flex-col items-center w-xs">
          <img
            src={`${ENDPOINT + school.logo}`}
            style={{ width: "150px" }}
            alt=""
          />
          <hr className="border border-gray-900 w-full" />
          <p className="font-semibold">
            {school.user.first_name} {school.user.last_name}
          </p>
          <p className="m-0">
            {" "}
            <span className="">Director</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Report;
