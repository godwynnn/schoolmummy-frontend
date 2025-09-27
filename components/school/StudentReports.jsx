import React, { useEffect, useState } from "react";
import SearchInput from "../SearchInput";
import ReportItem from "../school/ReportItem";

function StudentReports({ reports, studentProfile, schoolId }) {
  const [filteredReports, setFilteredReports] = useState(reports);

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
              <ReportItem key={report.id} report={report} studentProfile={studentProfile} schoolId={schoolId} />
            ))
          : ""}
      </div>
    </div>
  );
}

export default StudentReports;
