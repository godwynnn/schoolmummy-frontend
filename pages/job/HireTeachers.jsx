import { GET } from "../../utils/request";
import { useEffect, useState } from "react";
import Teachers from "../../components/job/Teachers";
import CircularLoading from "../../components/CircularLoading";

export default function HireTeachers() {
  const [value, setValue] = useState("1");
  const [teachers, setTeachers] = useState(null);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    GET({ url: "/job/teachers" })
      .then((response) => {
        if (response.status == "success") {
          setTeachers(() => response.teachers);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  return (
    <div>
      {teachers != null ? (
        <Teachers teachers={teachers} />
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}
