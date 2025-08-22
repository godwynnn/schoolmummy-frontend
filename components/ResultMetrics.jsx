import React, { useEffect, useState } from 'react'
import Input from './Input';
import Button from './Button';
import { PUT } from '../utils/request';
import toastMessage from '../utils/toast';
import { useLoadingContext } from '../contexts/LoadingContext';

function ResultMetrics({report}) {
  const [editReportForm, setEditReportForm] = useState({
    days_present: report?.days_present,
    days_absent: report?.days_absent,
    term_days: report?.term_days,
    student_id: report?.student_school_profile.id,
    report_id: report?.id,
    comment: report?.comment,
    school_id:report?.student_school_profile.school.id,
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

  console.log(report)
  useEffect(() => {
    if (report) {
      setEditReportForm((current) => ({
        ...current,
        days_present: report?.days_present,
        days_absent: report?.days_absent,
        term_days: report.term_days,
        student_id: report?.student_school_profile.id,
        comment: report?.comment,
        report_id:report?.id,
        school_id:report?.student_school_profile.school,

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
            } else if (response['status'] == "error") {
              toastMessage("error", response["error"]);
            }
          })
          .catch((error) => {
            toastMessage("error", error);
            setIsLoading(() => false);
          });
      };
    
  return (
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
  )
}

export default ResultMetrics