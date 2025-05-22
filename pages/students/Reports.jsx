import React, { useEffect, useState } from "react";
import ReportItem from "../../components/ReportItem";
import SearchInput from "../../components/SearchInput";
import { useReportsContext } from "../../contexts/student/ReportContext";

function Reports() {
  const { reports } = useReportsContext();
  const [filterReports, setFilteredReports] = useState(reports)

  useEffect(()=>{
    setFilteredReports(()=>reports)
  },[reports])
  return (
    <>
      {" "}
      <div className="flex flex-col items-center">
        <div className="container border-b border-b-gray-200 pb-3 flex flex-wrap items-center justify-between">
          <p className="text-lg">My Reports</p>
        </div>
      </div>
      <div className="mt-10 w-md">
        <SearchInput  placeholder={'Search Reports'} data={reports} attributes={['id','str']} setter={setFilteredReports} />
        <div className="mt-10">

        {filterReports?.length
          ? filterReports.map((report, _) => (
              <ReportItem key={report.id} report={report} />
            ))
          : ""}
        </div>
      </div>
    </>
  );
}

export default Reports;
