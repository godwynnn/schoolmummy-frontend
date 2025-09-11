import { MessageOutlined, Task, TaskAlt } from "@mui/icons-material";
import { Link, useParams } from "react-router-dom";
import { useTeacherProfilesContext } from "../../../contexts/teacher/TeacherProfiles";
import { useEffect, useState } from "react";
import CircularLoading from "../../../components/CircularLoading";
import InfoCard from "../../../components/InfoCard";

export default function Classroom() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cpid;
  const classId = params.clid;
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (teacherProfiles) {
      setProfile(
        () =>
          teacherProfiles.class_profiles.filter(
            (profile) =>
              profile.class.id == classId &&
              profile.school.id == schoolId &&
              profile.campus.id == campusId
          )[0]
      );
    }
  }, [teacherProfiles]);
  document.title = `${
    profile && profile?.class.section.name + " " + profile?.class.index
  } E-Classroom - SchoolMummy`;

  return (
    <section className="md:p-5 p-2">
      <div className="container pb-3 ">
        <span className="text-sm font-semibold">E-Classroom</span>
      </div>
      {profile != null ? (
        <div className=" space-y-5">
          <div>
            <div className="text-lg font-semibold">
              {profile?.class.section.name} {profile?.class.index}
            </div>
            <div className="text-xs text-gray-500">{profile?.school.name}</div>
          </div>
          {!profile.school.unpaid_invoices ? (
            <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto mt-10">
              <Link
                to={`/sms/teacher/e-classroom/assignments/${profile?.school?.id}/${profile?.campus?.id}/${profile?.class?.id}`}
                className={`relative p-4 rounded-2xl hover:scale-101 transition-transform duration-300 border bg-neutral-50 hover:bg-neutral-100 border-blue-200
            }`}
              >
                <p className="">
                  {" "}
                  <Task className="text-blue-600" />
                </p>
                <h3 className="text-lg font-semibold text-gray-800">
                  Assignments
                </h3>
                <p className="text-gray-600 text-xs"></p>
              </Link>
              <Link
                to={`/sms/teacher/e-classroom/chat/${profile?.school?.id}/${profile?.campus?.id}/${profile?.class?.id}`}
                className={`relative p-4 rounded-2xl hover:scale-101 transition-transform duration-300 border bg-neutral-50 hover:bg-neutral-100 border-green-200
            }`}
              >
                <p className="">
                  {" "}
                  <MessageOutlined className="text-green-600" />
                </p>
                <h3 className="text-lg font-semibold text-gray-800">Chat</h3>
                <p className="text-gray-600 text-xs"></p>
              </Link>
            </div>
          ) : (
            <div>
              <InfoCard
                status={"warning"}
                message={
                  "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
                }
              />
            </div>
          )}
        </div>
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}
