import React from "react";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { Dashboard } from "./SMSDashboard";
import Schools from "./Schools";
 
export function SMS() {
  const [activeTab, setActiveTab] = React.useState("overview");
  const data = [
    {
      label: "Overview",
      value: "overview",
      content: <Dashboard />
    },
    {
      label: "My Schools",
      value: "schools",
      content:<Schools />
    },
  ];
  return (
    <Tabs value={activeTab}>
      <TabsHeader
          className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-5"
        indicatorProps={{
          className:
            "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
        }}
      >
        {data.map(({ label, value }) => (
          <Tab
            key={value}
            value={value}
            onClick={() => setActiveTab(value)}
              className={`${activeTab === value ? "text-teal-700" : ""} w-max text-sm p-2`}
          >
            {label}
          </Tab>
        ))}
      </TabsHeader>
      <TabsBody>
        {data.map(({ value, content }) => (
          <TabPanel key={value} value={value} className="p-0">
            {content}
          </TabPanel>
        ))}
      </TabsBody>
    </Tabs>
  );
}