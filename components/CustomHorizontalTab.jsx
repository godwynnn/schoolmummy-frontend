import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useState } from "react";
import useResizeObserver from "use-resize-observer";

export default function CustomHorizontalTab({
  title,
  tools,
  defaultTab,
  rightContent,
}) {
  const { ref, width } = useResizeObserver();
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleTabChange = (value) => {
    setActiveTab(value);
  };

  return (
    <div className="flex flex-col relative pb-20">
      <div className="flex flex-col  overflow-hidden" ref={ref}>
        <div className="">
          {/* ============================ HEADER ============================ */}

          {/* ============================ BODY ============================ */}
          <Tabs value={activeTab}>
            <div>
              <div className="mb-5 flex flex-wrap gap-4 justify-between">
                <p className="text-lg font-semibold mb-1">{title}</p>
                {rightContent && <div>{rightContent}</div>}
              </div>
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
            </div>

            <TabsBody className="mt-0 px-3">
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
