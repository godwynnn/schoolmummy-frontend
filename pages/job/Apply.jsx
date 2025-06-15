import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import CircularLoading from "../../components/CircularLoading";
import formatCurrency from "../../utils/formatCurrency";
import {
  DateRangeOutlined,
  HomeOutlined,
  MoneyRounded,
  PersonOutline,
  WorkOutline,
} from "@mui/icons-material";
import Button from "../../components/Button";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import { useLoadingContext } from "../../contexts/LoadingContext";

function Apply() {
  const [job, setJob] = useState(null);
  const { user } = useUserContext();
  const navigate = useNavigate();
  const param = useParams();
  const [applicationForm, setApplicationForm] = useState({
    cover_letter: "",
    job: "",
  });
  const { setIsLoading } = useLoadingContext();
  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);

  useEffect(() => {
    if (job) {
      setApplicationForm((current) => ({
        job: job.id,
      }));
    }
  }, [job]);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(applicationForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });
    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [applicationForm]);

  useEffect(() => {
    GET({ url: "/job/detail", params: { job_id: param.id } })
      .then((response) => {
        if (response.status == "success") {
          setJob(() => response.job);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  const submitApplicationForm = () => {
    setIsLoading(() => true);

    POST({
      url: "/job/apply",
      body: applicationForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Application sent successfully");
          navigate(`/job/detail/${job.id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  return (
    <div className="md:p-5 p-3">
      {job != null ? (
        <>
          <div className="">
            <p className="text-2xl font-semibold">Apply</p>
          </div>
          <div className="mt-10">
            <div className="flex-1 flex-row flex-wrap flex gap-1">
              <div className="flex-1 flex-col flex gap-1">
                <p className="font-semibold  text-gray-900 leading-none md:text-xl text-lg">
                  {job.title}
                </p>
                <p className=" text-gray-400 leading-none text-sm">
                  {job.location}
                </p>
                <div className="flex flex-row flex-wrap gap-2 leading-none">
                  {job.subjects.slice(0, 3).map((subject) => (
                    <span className="text-xs leading-none text-white rounded-md bg-teal-400 p-1 leading-none flex items-center">
                      {subject}
                    </span>
                  ))}

                  {job.subjects.length ? (
                    <span>
                      {" "}
                      {job.subjects.length - 3 > 0 &&
                        `+${job.subjects.length - 3}`}{" "}
                    </span>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row flex-wrap gap-2 mt-2 capitalize text-xs">
              <p className="text-gray-500  leading-none flex flex-row items-center">
                <PersonOutline fontSize={"small"} className="text-gray-600" />{" "}
                {job.gender}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center">
                <HomeOutlined fontSize={"small"} className="text-gray-600" />{" "}
                {job.mode}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center">
                <WorkOutline fontSize={"small"} className="text-gray-600" />{" "}
                {job.type}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center">
                <MoneyRounded fontSize={"small"} className="text-gray-600" />{" "}
                {formatCurrency(job.salary, "NGN")}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center">
                <DateRangeOutlined
                  fontSize={"small"}
                  className="text-gray-600"
                />{" "}
                {new Date(job.date_time_added).toLocaleDateString()}
              </p>
            </div>
            <div className="mt-10">
              <div className="flex items-center flex-col">
                <div
                  className="p-4 w-full rounded-2xl flex-col flex items-center flex-1"
                  style={{
                    maxWidth: "550px",
                  }}
                >
                  <div className="w-full">
                    <div className="mt-4">
                      <Input
                        label={"Cover Letter"}
                        placeholder={"Tell employer more about you"}
                        max_char={500}
                        type={"textarea"}
                        value={applicationForm?.cover_letter}
                        onChange={(value) =>
                          setApplicationForm((current) => ({
                            ...current,
                            cover_letter: value,
                          }))
                        }
                      />
                    </div>
                    <p className=" mt-10 text-center">
                      <Button
                        disabled={submitBtnDisabled}
                        onClick={submitApplicationForm}
                        text={"Submit Application"}
                      />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default Apply;
