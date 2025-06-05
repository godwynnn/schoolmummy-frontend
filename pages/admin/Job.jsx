import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import Button from "../../components/Button";
import { GET } from "../../utils/request";
import { useEffect, useState } from "react";
import Teachers from "../../components/job/Teachers";
import CircularLoading from "../../components/CircularLoading";
import MyJobs from "../../components/admin/MyJobs";

export default function Jobs() {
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
    <Box sx={{ width: "100%" }}>
      <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <TabList
            onChange={handleChange}
            variant="fullWidth"
            aria-label="Jobs Label"
          >
            <Tab st className="capitalize" label="Market" value="1" />
            <Tab label="My Jobs" value="2" />
            {/* <Tab label="Profile" value="3" /> */}
          </TabList>
        </Box>
        <TabPanel value="1" style={{padding:0}}>
          {teachers != null ? (
            <Teachers teachers={teachers} />
          ) : (
            <CircularLoading />
          )}
        </TabPanel>
        <TabPanel value="2" style={{padding:0}}><MyJobs /></TabPanel>
        {/* <TabPanel value="3">Some details</TabPanel> */}
      </TabContext>
    </Box>
  );
}
