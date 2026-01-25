import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useState } from "react";
import useResizeObserver from "use-resize-observer";

export default function CustomHorizontalTab({ title, tools, defaultTab }) {
  const { ref, width } = useResizeObserver();
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleTabChange = (value) => {
    setActiveTab(value);
  };

  return (
    <div className="flex flex-col relative ">
      <div className="flex flex-col  overflow-hidden" ref={ref}>
        <div className="fixed" style={{ width: width }}>
          {/* ============================ HEADER ============================ */}

          {/* ============================ BODY ============================ */}
          <Tabs value={activeTab}>
            <TabsHeader
              className="bg-transparent gap-1 w-full pb-2 px-0 rounded-none overflow-x-auto"
              indicatorProps={{
                className: "bg-gray-200 shadow-none ",
              }}
            >
              {tools.map((tool) => (
                <Tab
                  key={tool.value}
                  value={tool.value}
                  onClick={() => {
                    handleTabChange(tool.value);
                  }}
                  className={`p-1 px-4 text-sm rounded-lg hover:bg-gray-100 w-max ${
                    activeTab === tool.value ? "text-teal-700" : ""
                  }`}
                >
                  {tool.label}
                </Tab>
              ))}
            </TabsHeader>

            <TabsBody className="mt-0 px-3  h-[calc(100vh-14rem)] overflow-y-auto">
              {tools.map((tool) => (
                <TabPanel key={tool.value} value={tool.value} className="p-2">
                  {tool.content}
                </TabPanel>
              ))}
            </TabsBody>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
