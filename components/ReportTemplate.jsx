import React, { useEffect, useState } from "react";
import ReportScore from "./ReportScore";
import ReportAttendance from "./ReportAttendance";
import { ENDPOINT } from "../utils/env";

function ReportTemplate({ report, student, campus, school }) {
  const [imageUrl, setImageUrl] = useState();
  const [base64, setBase64] = useState("");
  const [error, setError] = useState("");

  const handleConvert = async () => {
    setError("");
    try {
      const result = await convertToBase64(imageUrl);
      setBase64(result);
    } catch (err) {
      setError(err.toString());
    }
  };

  useEffect(() => {
    if (school.logo) {
      setImageUrl(() => `${ENDPOINT + school.logo}`);
      handleConvert(imageUrl);
    }
  }, [school]);

  const convertToBase64 = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "Anonymous"; // Required for cross-origin images
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const dataURL = canvas.toDataURL("image/png");
        resolve(dataURL);
      };
      img.onerror = (err) => reject("Failed to load image: " + err);
      img.src = url;
    });
  };
  return (
    <div className="relative h-full">
      <img
        src="/images/report-background.jpg"
        alt=""
        className=" rounded-2xl absolute top-0 right-0 left-0 bottom-0 opacity-5  w-full h-full"
      />
      <div className="z-10 relative p-5">
        <div className="flex flex-col items-center">
          <img src={`${base64}`} alt="" style={{ width: "40px" }} />
          <p className="text-gray text-4xl font-semibold">{school.name}</p>
          <p className="text-gray text-xl font-semibold">{campus.name}</p>
          <p className="text-sm">(school.motto)</p>
          <p className="text-xs">school.location</p>
        </div>
        <div className="mt-5">
          <p className="text-center font-semibold text-3xl">
            {report.term.name} {report.term.session.start_year}/
            {report.term.session.end_year}
          </p>
        </div>
        <div className="p-5">
          <div className="px-5 mt-5 flex flex-row w-full">
            <div className="w-[50%]">
              <p className="font-semibold">Name:</p>
              <p className=" font-18">
                {student.user.first_name} {student.user.last_name}
              </p>
            </div>
            <div className="w-[50%]">
              <p className="font-semibold">Class:</p>
              <p className="font-18">
                {report.class.section.name} {report.class.index}
              </p>
            </div>
            <div className="w-[50%]">
              <p className="font-semibold">Student IDN: </p>
              <p className="font-18">{student.sidn}</p>
            </div>

            <div className="w-[50%]">
              <p className="font-semibold">Term:</p>
              <p className="font-18">{report.term.name}</p>
            </div>
          </div>

          <div className="w-full">
            <div className="w-full m-0 bg-gray-100  mt-5">
              <table className="text-gray-800 p-1 text-center border w-full text-xs">
                <thead className="text-gray-800 bg-gray-200 p-1">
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
                    <ReportScore score={score} />
                  ))}
                  {report?.scores?.map((score, index) => (
                    <ReportScore score={score} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="w-full mt-5">
            <div className="flex flex-row justify-between">
              {report.days_present && <ReportAttendance report={report} />}
              {
                report.comment && 
              <div className="mt-2 bg-gray-50 p-2 border h-24 overflow-hidden w-sm">
                <p className="font-semibold font-sm-14  ">Teacher's Comment</p>
                <div className="bg-white rounded-md w-full">
                  <p className="text-xs">{report.comment}</p>
                </div>
              </div>
              }
            </div>
          </div>
          <div className="flex flex-col items-center mt-10">
            <div className="flex flex-col items-center w-xs">
              <img
                src={`/images/signature.png`}
                style={{ height: "75px" }}
                alt=""
              />
              <hr className="border border-gray-900 w-full" />
              <p className="font-semibold">
                {school.user.first_name} {school.user.last_name}
              </p>
              <p className="m-0">
                {" "}
                <span className="">
                  {report.class.section.name.includes("seconday")
                    ? "Principle"
                    : "Head Teacher"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportTemplate;
