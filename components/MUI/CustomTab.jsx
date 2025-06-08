import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import React, { useState } from "react";

function CustomTab({ className, label, Tabs, PanelContents }) {
  const [value, setValue] = useState("1");
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <TabList
            onChange={handleChange}
            variant="fullWidth"
            aria-label="Jobs Label"
          >
            {Tabs.map((tab, i) => (
              <Tab
                style={{ textTransform: "capitalize" }}
                className="capitalize"
                label={tab}
                value={`${i + 1}`}
                key={i}
              />
            ))}
          </TabList>
        </Box>
        {PanelContents.map((content, i) => (
          <TabPanel value={`${i + 1}`} style={{ padding: 0 }} key={i}>
            {content}
          </TabPanel>
        ))}
        {/* <TabPanel value="3">Some details</TabPanel> */}
      </TabContext>
    </Box>
  );
}

export default CustomTab;
