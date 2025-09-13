import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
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
  const location = useLocation();
  const navigate = useNavigate();

  const data = [
    {
      label: "Overview",
      value: "overview",
      content: <Dashboard />,
    },
    {
      label: "My Schools",
      value: "schools",
      content: <Schools />,
    },
  ];

  const [activeTab, setActiveTab] = useState(data[0].value);

  // Sync tab with URL
  useEffect(() => {
    if (data && data.length > 0) {
      const queryParams = new URLSearchParams(location.search);
      let currentTab = queryParams.get("tab");
      const validTabs = data.map((t) => t.value);

      if (!currentTab || !validTabs.includes(currentTab)) {
        currentTab = data[0].value;
        queryParams.set("tab", currentTab);
        navigate({ search: queryParams.toString() }, { replace: true });
      }

      setActiveTab(currentTab);
    }
  }, [location.search, data, navigate]);

  const handleTabChange = (value) => {
    const queryParams = new URLSearchParams(location.search);
    queryParams.set("tab", value);
    navigate({ search: queryParams.toString() });
  };

  return (
    <Tabs key={activeTab} value={activeTab} className="w-full">
      <TabsHeader
        className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-3"
        indicatorProps={{
          className:
            "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none transition-all duration-300",
        }}
      >
        {data.map(({ label, value }) => (
          <Tab
            key={value}
            value={value}
            onClick={() => handleTabChange(value)}
            className={`${
              activeTab === value ? "text-teal-700" : ""
            } w-max text-sm p-2`}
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
