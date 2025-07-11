import React, { useEffect, useState } from "react";
import ReportScore from "./ReportScore";
import ReportAttendance from "./ReportAttendance";
import { ENDPOINT } from "../utils/env";
import { PersonOutline } from "@mui/icons-material";

function ReportTemplate({ report, student, campus, school }) {
  const [imageUrl, setImageUrl] = useState();
  const [base64, setBase64] = useState("");
  const [passPortBase64, setPassportBase64] = useState("");
  const [error, setError] = useState("");

  const handleConvert = async (imageUrl) => {
    setError("");
    try {
      const result = await convertToBase64(imageUrl);
      return result;
    } catch (err) {
      setError(err.toString());
    }
  };

  useEffect(() => {
    if (school.logo) {
      handleConvert(`${ENDPOINT + school.logo}`).then((result) => {
        setBase64(() => result);
      });
    }
  }, [school]);

  console.log(base64);

  useEffect(() => {
    if (student?.user.passport_photograph) {
      handleConvert(`${ENDPOINT + student?.user.passport_photograph}`).then(
        (result) => {
          setPassportBase64(() => result);
        }
      );
    }
  }, [student]);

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
    <div className="relative h-full p-3">
      <div className="flex flex-row justify-around items-center">
        <div className="flex-1">
          <div>
            {student?.user?.passport_photograph ? (
              <img
                className="mx-auto w-32"
                src={passPortBase64}
                alt={student?.user?.first_name[0]}
              />
            ) : (
              <div className="mx-auto w-32 bg-blue-50 items-center justify-center flex relative">
                <PersonOutline
                  className="text-gray-400"
                  style={{ fontSize: "150px" }}
                />
              </div>
            )}
          </div>
        </div>
        <div className="flex-2">
          <img
            src="/images/report-background.jpg"
            alt=""
            className=" rounded-2xl absolute top-0 right-0 left-0 bottom-0 opacity-5  w-full h-full"
          />
          <div className="flex flex-col items-center">
            <img src={`${base64}`} alt="" style={{ width: "80px" }} />
            <p className="text-gray text-4xl font-semibold">{school.name}</p>
            <p className="text-gray text-xl font-semibold">{campus.name}</p>
            <p className="text-xs font-semibold">{school.motto}</p>
            <p className="text-xs">{school.location}</p>
          </div>
          <div className="mt-5">
            <p className="text-center font-semibold text-3xl">
              {report.term.name} {report.term.session.start_year}/
              {report.term.session.end_year}
            </p>
          </div>
        </div>
        <div className="flex-1"></div>
      </div>
      <div className="z-10 relative">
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

          <div className="w-full flex gap-4 pt-5">
            <div className="m-0 flex-1">
              <div>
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
              <div className="w-full mt-5">
                <div className="flex flex-row justify-between">
                  <ReportAttendance report={report} />
                </div>
              </div>
            </div>
            <div className="w-62">
              <div>
                <table class="min-w-full border border-gray-200 text-xs">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b">
                        Grade
                      </th>
                      <th class="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b">
                        Score Range
                      </th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-200">
                    <tr class="">
                      <td class="px-4 py-2 text-gray-800 font-medium">A1</td>
                      <td class="px-4 py-2 text-gray-700">75 – 100</td>
                    </tr>
                    <tr class="">
                      <td class="px-4 py-2 text-gray-800 font-medium">B2</td>
                      <td class="px-4 py-2 text-gray-700">70 – 74</td>
                    </tr>
                    <tr class="">
                      <td class="px-4 py-2 text-gray-800 font-medium">B3</td>
                      <td class="px-4 py-2 text-gray-700">65 – 69</td>
                    </tr>
                    <tr class="">
                      <td class="px-4 py-2 text-gray-800 font-medium">C4</td>
                      <td class="px-4 py-2 text-gray-700">60 – 64</td>
                    </tr>
                    <tr class="">
                      <td class="px-4 py-2 text-gray-800 font-medium">C5</td>
                      <td class="px-4 py-2 text-gray-700">55 – 59</td>
                    </tr>
                    <tr class="">
                      <td class="px-4 py-2 text-gray-800 font-medium">C6</td>
                      <td class="px-4 py-2 text-gray-700">50 – 54</td>
                    </tr>
                    <tr class="">
                      <td class="px-4 py-2 text-gray-800 font-medium">D7</td>
                      <td class="px-4 py-2 text-gray-700">45 – 49</td>
                    </tr>
                    <tr class="">
                      <td class="px-4 py-2 text-gray-800 font-medium">E8</td>
                      <td class="px-4 py-2 text-gray-700">40 – 44</td>
                    </tr>
                    <tr class="">
                      <td class="px-4 py-2 text-gray-800 font-medium">F9</td>
                      <td class="px-4 py-2 text-gray-700">0 – 39</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div>
                {report.comment && (
                  <div className="mt-2 bg-gray-50 p-2 border h-24 overflow-hidden">
                    <p className="font-semibold text-sm  ">Teacher's Comment</p>
                    <div className=" rounded-md w-full">
                      <p className="text-xs">{report.comment}</p>
                    </div>
                  </div>
                )}
              </div>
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
