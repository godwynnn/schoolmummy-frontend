import { useEffect, useState } from "react";
import SearchInput from "../../components/SearchInput";
import { useReportsContext } from "../../contexts/student/ReportContext";
import ReportItem from "./components/ReportItem";

function Reports() {
  const { reports } = useReportsContext();
  const [filterReports, setFilteredReports] = useState(reports);

  useEffect(() => {
    setFilteredReports(() => reports);
  }, [reports]);
  return (
    <>
      <div className="p-2">
        <div className="">
          <p className="text-sm font-semibold">My Reports</p>
        </div>
        <div className="mt-10">
          <SearchInput
            placeholder={"Search Reports"}
            data={reports}
            attributes={["id", "str"]}
            setter={setFilteredReports}
          />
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
