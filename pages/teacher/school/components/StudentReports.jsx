import { useEffect, useState } from "react";
import SearchInput from "../../../../components/SearchInput";
import { submitRequest } from "../../../../utils/submitRequest";
import ReportItem from "./ReportItem";

function StudentReports({ studentProfile }) {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState(reports);

  const getStudentReports = async () => {
    submitRequest({
      url: "/teacher/school/class/student/reports",
      params: {
        school_id: studentProfile.school.id,
        school_class_id: studentProfile.class_profile.school_class.id,
        student_id: studentProfile.user.id,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setReports(() => res.reports);
        }
      },
    });
  };

  useEffect(() => {
    getStudentReports();
  }, []);

  useEffect(() => {
    setFilteredReports(() => reports);
  }, [reports]);
  return (
    <div className="w-md">
      <SearchInput
        placeholder={"Search reports"}
        data={reports}
        attributes={["id", "str"]}
        setter={setFilteredReports}
      />
      <div className="mt-10">
        {filteredReports?.length
          ? filteredReports.map((report, _) => (
              <ReportItem
                key={report.id}
                report={report}
                studentProfile={studentProfile}
              />
            ))
          : ""}
      </div>
    </div>
  );
}

export default StudentReports;
