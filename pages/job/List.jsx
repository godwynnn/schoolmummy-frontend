import { useEffect, useState } from "react";
import CircularLoading from "../../components/CircularLoading";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";
import Jobs from "./components/Jobs";

export default function List() {
  const [value, setValue] = useState("1");
  const [jobs, setJobs] = useState(null);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    GET({ url: "/job/list" })
      .then((response) => {
        if (response.status == "success") {
          setJobs(() => response.jobs);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  return <div>{jobs != null ? <Jobs jobs={jobs} /> : <CircularLoading />}</div>;
}
