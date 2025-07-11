import React, { useEffect, useRef, useState } from "react";
import { Download } from "@mui/icons-material";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import Button from "../../components/Button";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import Report from "../../components/ReportTemplate";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import Input from "../../components/Input";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";

function StudentReport() {
  const { teacherProfiles, setTeacherProfiles } = useTeacherProfilesContext();
  const [schoolProfile, setSchoolProfile] = useState(null);
  const params = useParams();
  const campusProfileId = params.cid;
  const [report, setReport] = useState(null);
  const reportId = params.id;
  const [student, setStudent] = useState(null);
  const [campusProfile, setCampusProfile] = useState(null);
  document.title = `${student?.user?.first_name || ""} ${
    student?.user?.last_name || ""
  } Report - SchoolMummy`;
useEffect(()=>{

  console.log(schoolProfile)
  console.log(campusProfile)
  console.log(teacherProfiles)
},[])
  useEffect(() => {
    if (campusProfile) {
      setStudent(
        (_) =>
          campusProfile.students?.filter(
            (student) => student.id == report.student
          )[0]
      );
    }
  }, [campusProfile]);

  const [attachPinForm, setAttachPinForm] = useState({
    pin: "",
    report_id: reportId,
  });

  const [editReportForm, setEditReportForm] = useState({
    days_present: report?.days_present,
    days_absent: report?.days_absent,
    term_days: report?.term_days,
    student_id: report?.student,
    report_id: reportId,
    comment: report?.comment,
  });

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    if (
      // !editReportForm.days_absent ||
      // !editReportForm.days_present ||
      !editReportForm.student_id ||
      !editReportForm.report_id
      // || !editReportForm.term_days
    )
      setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [editReportForm]);

  useEffect(() => {
    if (report) {
      setEditReportForm((current) => ({
        ...current,
        days_present: report?.days_present,
        days_absent: report?.days_absent,
        term_days: report.term_days,
        student_id: report?.student,
        comment: report?.comment,
      }));
    }
  }, [report]);

  const submitEditReportForm = () => {
    setIsLoading(() => true);
    PUT({
      url: "/teacher/report",
      body: editReportForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Saved successfully");
          setTeacherProfiles((_) => response.profiles);
        } else if (response.error == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  useEffect(() => {
    if (teacherProfiles) {
      setCampusProfile(
        (_) =>
          teacherProfiles.campus_profiles?.filter(
            (profile) => profile.id == campusProfileId
          )[0]
      );
    }
  }, [teacherProfiles]);

  useEffect(() => {
    if (teacherProfiles && campusProfile) {
      setSchoolProfile(
        (_) =>
          teacherProfiles.school_profiles?.filter(
            (schoolProfile) => schoolProfile.school.id == campusProfile.school.id
          )[0]
      );
    }
  }, [teacherProfiles, campusProfile]);

  useEffect(() => {
    if (teacherProfiles) {
      setReport(
        () =>
          teacherProfiles.reports?.filter(
            (report, _) => report.id == reportId
          )[0]
      );
    }
  }, [teacherProfiles]);

  const reportRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);

  const downloadPDF = async () => {
    const element = reportRef.current;
    if (!element) {
      alert("No element found");
    }
    const reportCanvas = await html2canvas(element);
    const reportData = reportCanvas.toDataURL("image/png");
    const reportPdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: "A4",
    });
    reportPdf.addImage(reportData, "png", 0, 0, 450, 630);
    reportPdf.save(
      `${student.user.first_name}-${student.user.last_name}-${report.class.section.name}-${report.class.index}-${report.term.name}-report.pdf`
    );
  };
  return (
    <div className="md:p-3 p-2">
      {student != null ? (
        student ? (
          <>
            <div className="">
              <span className="text-2xl font-semibold">Student Report</span>

              <p className="md:text-sm">
                <span className="font-semibold">
                  {student?.user?.first_name} {student?.user?.last_name}
                </span>{" "}
                {report &&
                  `- ${report?.class.section.name} ${report?.class.index}`}
              </p>
            </div>
            <div className="mt-10">
              <Tabs
                onSelect={(index) => setActiveTab(() => index)}
                className={`flex flex-col relative`}
              >
                <TabList
                  className={`flex flex-wrap md:gap-1 gap-1 w-full bg-white mt-5 sm:text-sm text-xs font-semibold mb-10`}
                >
                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 0 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Preview
                    </button>
                  </Tab>
                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 1 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Metrics
                    </button>
                  </Tab>
                </TabList>

                <TabPanel>
                  {report ? (
                    <>
                      <div className="">
                        <Button
                          onClick={() => downloadPDF()}
                          text={"Download"}
                          icon={<Download />}
                        ></Button>
                      </div>
                      <div className="p-5">
                        <div
                          className="relative w-[900px] h-[1260px] mt-10"
                          ref={reportRef}
                        >
                          {report ? (
                            report.scores.length &&
                            student &&
                            schoolProfile &&
                            campusProfile ? (
                              <Report
                                report={report}
                                student={student}
                                school={schoolProfile.school}
                                campus={campusProfile.campus}
                              />
                            ) : (
                              <p>No report found</p>
                            )
                          ) : (
                            <CircularLoading />
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <CircularLoading />
                  )}
                </TabPanel>
                <TabPanel>
                  <div className="bg-gray-50 p-5 rounded-lg md:w-xl">
                    <div className="">
                      <p className="font-semibold">Attendance</p>
                      <div className="mt-2">
                        <Input
                          label={"Days Present"}
                          value={editReportForm.days_present}
                          onChange={(value) => {
                            setEditReportForm((current) => ({
                              ...current,
                              days_present: value,
                            }));
                          }}
                        ></Input>
                      </div>
                      <div className="mt-2">
                        <Input
                          label={"Days Absent"}
                          value={editReportForm.days_absent}
                          onChange={(value) => {
                            setEditReportForm((current) => ({
                              ...current,
                              days_absent: value,
                            }));
                          }}
                        ></Input>
                      </div>
                      <div className="mt-2">
                        <Input
                          label={"Total"}
                          value={editReportForm.term_days}
                          onChange={(value) => {
                            setEditReportForm((current) => ({
                              ...current,
                              term_days: value,
                            }));
                          }}
                        ></Input>
                      </div>
                    </div>
                    <div>
                      <div className="mt-5">
                        <p className="font-semibold">Others</p>
                        <div className="mt-2">
                          <Input
                            max_char={150}
                            type={"textarea"}
                            label={"Comment"}
                            value={editReportForm.comment}
                            onChange={(value) => {
                              setEditReportForm((current) => ({
                                ...current,
                                comment: value,
                              }));
                            }}
                          ></Input>
                        </div>
                      </div>
                    </div>
                    <div className="mt-10">
                      <Button
                        text={"Save"}
                        disabled={btnDisabled}
                        onClick={submitEditReportForm}
                      />
                    </div>
                  </div>
                </TabPanel>
              </Tabs>
            </div>
          </>
        ) : (
          <p className="text-center">Student not found</p>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default StudentReport;
