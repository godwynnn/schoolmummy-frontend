import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import SearchInput from "../../components/SearchInput";
import ReportItem from "../school/components/ReportItem";

function Reports() {
  const { classProfile } = useOutletContext();

  console.log(classProfile)

  const [reports, setReports] = useState(null);
  const [filterReports, setFilteredReports] = useState(null);

  useEffect(() => {
    if (!classProfile) return;
    if (classProfile.reports.length) {
      setReports(() => classProfile.reports);
    } else {
      setReports("");
    }
  }, [classProfile]);

  useEffect(() => {
    if (reports) setFilteredReports(() => reports);
  }, [reports]);
  return (
    <>
      <div className="p-2">
        <p className="text-2xl font-semibold">Reports </p>
        <div className="mt-10">
          <SearchInput
            placeholder={"Search Reports"}
            data={reports}
            attributes={["id", "str"]}
            setter={setFilteredReports}
          />
          <div className="mt-10">
            {filterReports != null ? (
              filterReports?.length ? (
                filterReports.map((report, _) => (
                  <ReportItem key={report.id} report={report} />
                ))
              ) : (
                "No reports for this student yet"
              )
            ) : (
              <CircularLoading />
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Reports;
