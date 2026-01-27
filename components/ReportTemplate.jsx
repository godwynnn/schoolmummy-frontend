import { PersonOutline } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { ENDPOINT } from "../utils/env";
import QRCode from "./QRCode";
import ReportAttendance from "./ReportAttendance";
import ReportScore from "./ReportScore";

function ReportTemplate({ report, verify }) {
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
    if (report.school?.logo) {
      handleConvert(`${ENDPOINT + report.school?.logo}`).then((result) => {
        setBase64(() => result);
      });
    }
  }, []);

  useEffect(() => {
    if (report?.user?.avatar) {
      handleConvert(`${ENDPOINT + report?.user?.avatar}`).then((result) => {
        setPassportBase64(() => result);
      });
    }
  }, [report]);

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
            {report?.user?.avatar ? (
              <img
                className="mx-auto w-32 rounded-md"
                src={passPortBase64}
                alt={report?.user?.first_name[0]}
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
            src="/images/wave3.png"
            alt=""
            className=" rounded-2xl absolute top-0 right-0 left-0 bottom-0 opacity-5  w-full h-full"
          />
          <div className="flex flex-col items-center">
            <img src={`${base64}`} alt="" style={{ width: "80px" }} />
            <p className="text-gray text-4xl font-semibold">
              {report.school?.name}
            </p>
            <p className="text-gray text-xl font-semibold">
              {report?.campus?.name}
            </p>
            <p className="text-xs font-semibold">{report.school?.motto}</p>
            <p className="text-xs">{report.school?.location}</p>
          </div>
          <div className="mt-5">
            <p className="text-center font-semibold text-3xl capitalize">
              {report.academic_cycle?.name}{" "}
              {report.academic_cycle?.session?.start_year}/
              {report.academic_cycle?.session?.end_year}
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
                {report?.user?.first_name} {report?.user?.last_name}
              </p>
            </div>
            <div className="w-[50%]">
              <p className="font-semibold">Class:</p>
              <p className="font-18">{report?.school_class?.name}</p>
            </div>
            {/* <div className="w-[50%]">
              <p className="font-semibold">Student IDN: </p>
              <p className="font-18">{report?.sidn}</p>
            </div> */}

            <div className="w-[50%]">
              <p className="font-semibold">Term:</p>
              <p className="font-18 capitalize">
                {report.academic_cycle?.name}
              </p>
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
                      {report.school?.test_types
                        ?.sort((a, b) => a.code.localeCompare(b.code))
                        .map((ts) => (
                          <th
                            scope="col"
                            className="uppercase p-1 border"
                            title={ts.name}
                          >
                            {ts.code}
                          </th>
                        ))}
                      <th className="p-1 border">TOTAL</th>
                      <th className="p-1 border">GRADE</th>
                    </tr>
                  </thead>
                  <tbody className="">
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
                    ))}
                    {report?.scores?.map((score, index) => (
                      <ReportScore report={report} score={score} />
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
                    <tr>
                      <td class="px-4 py-2 text-gray-800 font-medium">A</td>
                      <td class="px-4 py-2 text-gray-700">70 – 100</td>
                    </tr>
                    <tr>
                      <td class="px-4 py-2 text-gray-800 font-medium">B</td>
                      <td class="px-4 py-2 text-gray-700">60 – 69</td>
                    </tr>
                    <tr>
                      <td class="px-4 py-2 text-gray-800 font-medium">C</td>
                      <td class="px-4 py-2 text-gray-700">50 – 59</td>
                    </tr>
                    <tr>
                      <td class="px-4 py-2 text-gray-800 font-medium">D</td>
                      <td class="px-4 py-2 text-gray-700">45 – 49</td>
                    </tr>
                    <tr>
                      <td class="px-4 py-2 text-gray-800 font-medium">F</td>
                      <td class="px-4 py-2 text-gray-700">0 – 44</td>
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

          {/* <div className="flex  items-center justify-between mt-10">
            <div className="flex flex-col items-center">
              <img
                src={`/images/signature.png`}
                style={{ height: "75px" }}
                alt=""
              />
              <hr className="border border-gray-900 w-full" />
              <p className="font-semibold">
                {report.school?.user.first_name} {report.school?.user.last_name}
              </p>
              <p className="m-0 text-sm">
                Authorized Signatory
              </p>
            </div>
       
          </div> */}
        </div>
      </div>
          {!verify && (
                <div className="flex absolute bottom-5 right-2 items-center flex-col">
                  <QRCode
                    data={`https://schoolmummy.com/verify-report/${report?.id}`}
                    size={120}
                    fgColor="#000000"
                    bgColor="#ffffff"
                  />
                  <p className="text-xs leading-0">Scan to verify</p>
                </div>
              )}
    </div>
  );
}

export default ReportTemplate;
