import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import CircularLoading from "../../../components/CircularLoading";
import SearchInput from "../../../components/SearchInput";
import ApplicationCard from "./ApplicationCard";
import JobInfo from "./JobInfo";

export default function OwnerJobDetails({ job, applications }) {
  const [activeTab, setActiveTab] = useState("details");

  const [filteredApplications, setFilteredApplications] = useState([]);
  const [filteredApplicationsData, setFilteredApplicationsData] = useState([]);

  useEffect(() => {
    applications && setFilteredApplications(applications);
  }, [applications]);

  useEffect(() => {
    filteredApplicationsData &&
      setFilteredApplications(
        applications?.filter((a) =>
          filteredApplicationsData.map((fad) => fad.id).includes(a.user.id),
        ),
      );
  }, [filteredApplicationsData]);
  const data = [
    {
      label: "Details",
      value: "details",
      content: (
        <>
          <div className="p-2 mt-5">
            {job != null ? <JobInfo job={job} /> : <CircularLoading />}
          </div>
        </>
      ),
    },
    {
      label: (
        <div className="flex flex-row gap-1 items-center">
          <p>Applications</p>
          <p className="h-4 min-w-4 bg-sky-500 text-white items-center flex justify-center rounded-full text-[10px] p-1">
            {applications?.length}
          </p>
        </div>
      ),
      value: "applications",
      content: (
        <>
          <div className="flex justify-center mt-5">
            <SearchInput
              data={applications?.map((application, _) => ({
                ...application.user,
              }))}
              setter={setFilteredApplicationsData}
              attributes={["first_name", "last_name"]}
              placeholder={"Search applications"}
            />
          </div>
          <div className="mt-5">
            {filteredApplications?.map((application, i) => (
              <ApplicationCard application={application} job={job} key={i} />
            ))}
          </div>
        </>
      ),
    },
  ];

  return (
    <Tabs value={activeTab}>
      <TabsHeader
        className="rounded-none border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-5"
        indicatorProps={{
          className:
            "bg-transparent border-b-2 border-sky-700 shadow-none rounded-none",
        }}
      >
        {data.map(({ label, value }) => (
          <Tab
            key={value}
            value={value}
            onClick={() => setActiveTab(value)}
            className={`${
              activeTab === value ? "text-sky-700" : ""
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
