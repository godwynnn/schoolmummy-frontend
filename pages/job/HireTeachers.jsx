import { GET } from "../../utils/request";
import { useEffect, useState } from "react";
import Teachers from "../../components/job/Teachers";
import CircularLoading from "../../components/CircularLoading";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";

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
     <PageUpgradeWrapper
      element={
    <div>
      {teachers != null ? (
        <Teachers teachers={teachers} />
      ) : (
        <CircularLoading />
      )}
    </div>
      }
       text={"Upgrade now to hire Teachers"}
      plans={[
        { name: "free", limit: 0 },
        { name: "basic", limit: 0 },
        { name: "premium", limit: -1 },
      ]}
      />

  );
}
