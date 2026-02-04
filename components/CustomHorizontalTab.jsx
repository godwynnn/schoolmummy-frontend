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

          <div className="flex flex-wrap gap-4 justify-between  items-center border-b-gray-200 p-2 px-4">
            <p className="text-lg font-semibold">{title}</p>
            {rightContent && <div>{rightContent}</div>}
          </div>
          {/* ============================ BODY ============================ */}
          <Tabs value={activeTab}>
            <div>
              <TabsHeader
                className="bg-transparent w-full p-0 h-10  border-b border-gray-200 rounded-0 rounded-none overflow-x-auto"
                indicatorProps={{
                  className:
                    "rounded-none shadow-none border-b border-b-2 animation ",
                }}
              >
                {tools.map((tool) => (
                  <Tab
                    key={tool.value}
                    value={tool.value}
                    onClick={() => {
                      handleTabChange(tool.value);
                    }}
                    className={`p-1 px-4 text-sm max-sm:text-xs rounded-none overflow-x-hidden hover:bg-gray-100 w-max whitespace-nowrap ${
                      activeTab === tool.value ? "text-teal-700" : ""
                    }`}
                  >
                    {tool.label}
                  </Tab>
                ))}
              </TabsHeader>
            </div>

            <TabsBody className="mt-0 px-3" animate={false}>
              {tools.map((tool) => (
                <TabPanel
                  key={tool.value}
                  value={tool.value}
                  className="p-2"
                  animate={false}
                >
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
