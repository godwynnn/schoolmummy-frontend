import { useState } from "react";
import CircularLoading from "../../components/CircularLoading";
import { UseApplicationsContext } from "../../contexts/job/ApplicationsContext";
import Applications from "../../components/job/Applications";

export default function Me() {
  const [value, setValue] = useState("1");
  const { applications, jobs } = UseApplicationsContext();
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div>
      {applications != null ? (
        applications.length > 0 ? (
          <Applications applications={applications} jobs={jobs} />
        ) : (
          "No jobs here"
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}
