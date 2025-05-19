import React, { useEffect, useState } from "react";
import SearchInput from "../SearchInput";
import ReportItem from "./ReportItem";

function StudentReports({ reports, campus }) {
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
              <ReportItem key={report.id} report={report} campus={campus} />
            ))
          : ""}
      </div>
    </div>
  );
}

export default StudentReports;
