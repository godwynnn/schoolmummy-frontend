import React, { useEffect, useRef, useState } from "react";
import { Download } from "@mui/icons-material";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { useUserContext } from "../../contexts/UserContext";
import ResultScore from "../../components/student/ResultScore";
import ResultAttendance from "../../components/student/ResultAttendance";
import Button from "../../components/Button";
import { useParams } from "react-router-dom";
import Input from "../../components/Input";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import toastMessage from "../../utils/toast";
import { PUT } from "../../utils/request";
import { useResultsContext } from "../../contexts/student/ResultsContext";

function Result() {
  const { user, setUser } = useUserContext();
  const { results,setResults } = useResultsContext();
  const [result, setResult] = useState("");
  const params = useParams();
  const resultId = params.id;
  const [attachPinForm, setAttachPinForm] = useState({
    pin: "",
    result_id: resultId,
  });

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(attachPinForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [attachPinForm]);

  const attachResultToPin = () => {
    setIsLoading(() => true);
    PUT({
      url: "/student/attach-result-to-pin",
      body: attachPinForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setResults((_) => response.results);
          // toastMessage('success','PIN attached')
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  useEffect(() => {
    if (results) {
      setResult(() => results.filter((result, _) => result.id == resultId)[0]);
    }
  }, [results]);

  const resultRef = useRef(null);

  const downloadPDF = async () => {
    const element = resultRef.current;
    if (!element) {
      alert("No element found");
    }
    const resultCanvas = await html2canvas(element);
    const resultData = resultCanvas.toDataURL("image/png");
    const resultPdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: "A4",
    });
    resultPdf.addImage(resultData, "png", 0, 0, 450, 630);
    resultPdf.save("result.pdf");
  };
  return (
    <div className=" relative w-full p-20">
      <div className="container pb-3 ">
        <span className="text-lg rounded-full p-1 text-xs bg-gray-200 px-3 font-semibold">
          /Result
        </span>
      </div>
      <div className="flex flex-col items-center">
        {!result?.campus?.school.require_result_pin || result?.pin ? (
          <>
            <div className="absolute right-5 top-5 z-20 ">
              <Button
                onClick={() => downloadPDF()}
                text={"Download"}
                className={
                  "bg-blue-500 hover:bg-blue-600 text-white font-semibold cursor-pointer"
                }
                icon={<Download />}
              ></Button>
            </div>
            <div className="p-10 relative w-[900] h-[1260px]" ref={resultRef}>
              <img
                src="/images/result-background.jpg"
                alt=""
                className=" rounded-2xl absolute z-0 top-0 right-0 left-0 bottom-0 opacity-15  w-full "
              />
              {result ? (
                <div className="flex items-center flex-col z-10 relative ">
                  <div className="flex flex-col items-center">
                    <img
                      src="/algoridm/academy-favicon.png"
                      alt=""
                      style={{ width: "40px" }}
                    />
                    <p className="text-gray font-semibold">Algoridm Academy</p>
                    <p>Abia State, Nigeria.</p>
                  </div>
                  <div className="px-5 mt-5 flex flex-row w-full">
                    <div className="w-[50%]">
                      <p className="font-semibold">Name of student:</p>
                      <p className=" font-18">
                        {user.first_name} {user.last_name}
                      </p>
                    </div>
                    <div className="w-[50%]">
                      <p className="font-semibold">Class:</p>
                      <p className="font-18">
                        {result.class.section.name} {result.class.index}
                      </p>
                    </div>

                    <div className="w-[50%]">
                      <p className="font-semibold">Term:</p>
                      <p className="font-18">{result.term.name}</p>
                    </div>
                    <div className="w-[50%]">
                      <p className="font-semibold">Session: </p>
                      <p className="font-18">
                        {result.term.session.start_year}/
                        {result.term.session.end_year}
                      </p>
                    </div>
                  </div>

                  <div className="w-full">
                    <div className="w-full m-0 bg-gray-100  mt-5">
                      <table className="text-gray-800 bg-gray-200 p-1 text-center border w-full">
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
                          {result?.scores?.map((score, index) => (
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
                        <p className="font-semibold font-sm-14  ">
                          TEACHER'S FEEDBACK
                        </p>
                      </div>
                      <div className="uk-width-1-1 bg-light p-2 ">
                        <p> Some feedback</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <img
                      src="/algoridm/ads-full.png"
                      style={{ width: "150px" }}
                      alt=""
                    />
                    <hr className="border border-gray-900 w-full" />
                    <p className="font-semibold">Chinecherem A. Mbah</p>
                    <p className="m-0">
                      {" "}
                      <span className="font-semibold">President,</span> Algoridm
                      Academy
                    </p>
                  </div>
                </div>
              ) : (
                <p>No result found</p>
              )}
            </div>
          </>
        ) : (
          <div className="w-lg text-center">
            {result ? (
              <>
                <Input
                  label={"Enter Result PIN"}
                  onChange={(value)=>{
                    setAttachPinForm((current)=>({
                      ...current,pin:value
                    }))
                  }}
                  placeholder={`e.g ${result?.campus?.school.name
                    .split(" ")
                    .map((nameWord, _) => nameWord[0])
                    .join("")}1234567890`}
                />
                <Button onClick={attachResultToPin} disabled={submitBtnDisabled} text={"Submit"} className={"mt-5"} />
              </>
            ) : (
              <CircularLoading />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Result;
