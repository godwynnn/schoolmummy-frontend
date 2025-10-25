import { useEffect, useState } from "react";
import SearchInput from "../../components/SearchInput";
import { useReportsContext } from "../../contexts/student/ReportContext";
import ReportItem from "../school/components/ReportItem";

function Reports() {
  const { reports } = useReportsContext();
  const [filterReports, setFilteredReports] = useState(reports)

  useEffect(()=>{
    setFilteredReports(()=>reports)
  },[reports])
  return (
    <>
      <div className="p-2">
        <p className="text-2xl font-semibold">Reports </p>
      <div className="mt-10">
        <SearchInput  placeholder={'Search Reports'} data={reports} attributes={['id','str']} setter={setFilteredReports} />
        <div className="mt-10">

        {filterReports?.length
          ? filterReports.map((report, _) => (
              <ReportItem key={report.id} report={report} />
            ))
          : ""}
        </div>
      </div>
      </div>
    </>
  );
}

export default Reports;
