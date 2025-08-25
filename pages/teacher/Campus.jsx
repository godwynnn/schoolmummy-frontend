import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Students from "../../components/teacher/Students";
import CampusSettings from "../../components/teacher/CampusSettings";
import ClassCard from "../../components/teacher/ClassCard";
import CircularLoading from "../../components/CircularLoading";
import Teachers from "../../components/teacher/Teachers";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import { GET } from "../../utils/request";
import NotFound from "../../components/NotFound";
import toastMessage from "../../utils/toast";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import ReportPins from "../../components/admin/ReportPins";
import UnpaidBanner from "../../components/UnPaidBanner";
import InfoCard from "../../components/InfoCard";

function Campus() {
  const [schoolProfile, setSchoolProfile] = useState(null);
  const [campusProfile, setCampusProfile] = useState(null);
  const [campusTeachers, setCampusTeachers] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  document.title = `${campusProfile?.campus?.name || ""} - SchoolMummy`;

  useEffect(() => {
    if (campusId) {
      GET({
        url: "/teacher/campus-teachers",
        params: { campus_id: campusId, school_id: schoolId },
      }).then((response) => {
        if (response.teachers) {
          setCampusTeachers(() => response.teachers);
        } else if (response.error) {
          setCampusTeachers(() => false);
        }
      });
    }
  }, [campusId]);

  useEffect(() => {
    if (campusId && schoolId) {
      GET({
        url: "/teacher/campus-profile",
        params: { campus_id: campusId, school_id: schoolId },
      }).then((response) => {
        if (response.profile) {
          setCampusProfile(() => response.profile);
          setSchoolProfile(() => response.profile.school_profile);
        } else if (response.error) {
          setCampusProfile(() => false);
          setSchoolProfile(() => false);
        }
      });
    }
  }, [campusId, schoolId]);

  const [activeTab, setActiveTab] = React.useState("classes");
  const [data, setData] = useState(null);

  useEffect(() => {
    if (campusProfile) {
      setData(() => [
        {
          label: "Classes",
          value: "classes",
          content: (
            <div className="w-full flex flex-wrap flex-row gap-5">
              {" "}
              {campusProfile ? (
                campusProfile.class_profiles.map((classProfile) => (
                  <ClassCard
                    key={classProfile.id}
                    schoolProfile={schoolProfile}
                    campusProfile={campusProfile}
                    classProfile={classProfile}
                  />
                ))
              ) : (
                <CircularLoading />
              )}
            </div>
          ),
        },
        {
          label: "Students",
          value: "students",
          content: (
            <Students
              students={campusProfile.students}
              campus={campusProfile?.campus}
              schoolProfile={schoolProfile}
            ></Students>
          ),
        },
        {
          label: "Teachers",
          value: "teachers",
          content: (
            <Teachers
              teachers={campusTeachers}
              campus={campusProfile?.campus}
              school={schoolProfile?.school}
            />
          ),
        },
        {
          label: "PINS",
          value: "pins",
          hide: !(
            schoolProfile.school.plan &&
            schoolProfile.school.plan?.name.toLowerCase() != "free" &&
            schoolProfile.school?.require_report_pin
          ),
          content: (
            <ReportPins
              campus={campusProfile.campus}
              plan={schoolProfile.school.plan}
            />
          ),
        },
        {
          label: "Settings",
          value: "settings",
          content: (
            <CampusSettings
              campus={campusProfile?.campus}
              school={schoolProfile?.school}
            />
          ),
        },
      ]);
    }
  }, [campusProfile, campusTeachers, schoolProfile]);

  return schoolProfile != null && campusProfile != null ? (
    <div className="relative container md:p-5 p-3">
      {schoolProfile && campusProfile ? (
        <>
          <div className="container pb-3">
            <span className="text-md font-semibold">Campus</span>
            <p className="text-2xl">
              <span className="font-semibold">
                {campusProfile?.campus?.name}
              </span>
            </p>
            <p className="text-sm"> {schoolProfile?.school?.name}</p>
          </div>
          {!campusProfile.school.unpaid_invoices ? (
            <>
              {data ? (
                <Tabs
                  value={activeTab}
                  onChange={(value) => setActiveTab(value)}
                  className="w-full"
                >
                  <TabsHeader
                    className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-3"
                    indicatorProps={{
                      className:
                        "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
                    }}
                  >
                    {data.map(
                      ({ label, value, hide }) =>
                        !hide && (
                          <Tab
                            key={value}
                            value={value}
                            onClick={() => setActiveTab(value)}
                            className={`${
                              activeTab === value ? "text-teal-700" : ""
                            } w-max text-sm  p-2`}
                          >
                            {label}
                          </Tab>
                        )
                    )}
                  </TabsHeader>
                  <TabsBody>
                    {data.map(
                      ({ value, content, hide }) =>
                        !hide && (
                          <TabPanel key={value} value={value}>
                            {content}
                          </TabPanel>
                        )
                    )}
                  </TabsBody>
                </Tabs>
              ) : (
                <CircularLoading />
              )}
            </>
          ) : (
            <InfoCard status={'warning'} message={"Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."} />
          )}
        </>
      ) : (
        <NotFound />
      )}
    </div>
  ) : (
    <CircularLoading />
  );
}

export default Campus;
