import React, { useEffect, useState } from "react";
import { Button, Card } from "flowbite-react";
import { useNavigate, useParams } from "react-router-dom";
import { GET } from "../../../utils/request";
import toastMessage from "../../../utils/toast";
import { useTeacherProfilesContext } from "../../../contexts/teacher/TeacherProfiles";
import CircularLoading from "../../../components/CircularLoading";

export default function TeacherAssignmentsList() {
  const [assignments, setAssignments] = useState(null);
  const { teacherProfiles } = useTeacherProfilesContext();
  const params = useParams();
  const navigate = useNavigate();
  const schoolId = params.sid;
  const campusId = params.cpid;
  const classId = params.clid;
  const [profile, setProfile] = useState(null);

  document.title = `${
    profile ? profile?.class.section.name + " " + profile?.class.index : ""
  } Assignments - SchoolMummy`;

  useEffect(() => {
    if (teacherProfiles) {
      setProfile(
        teacherProfiles.class_profiles.find(
          (profile) =>
            profile.class.id == classId &&
            profile.school.id == schoolId &&
            profile.campus.id == campusId
        )
      );
    }
  }, [teacherProfiles, classId, schoolId, campusId]);

  useEffect(() => {
    if (profile) {
      GET({
        url: "/classroom/teacher/assignments",
        params: {
          school: profile.school.id,
          campus: profile.campus.id,
          classroom_class: profile.class.id,
          teacher: profile.teacher,
        },
      })
        .then((res) => {
          if (res.status === "success") {
            setAssignments(res.assignments);
          } else {
            toastMessage("error", res.error);
          }
        })
        .catch((err) => toastMessage("error", err));
    }
  }, [profile]);

  return (
    <section className="md:p-5 p-2">
      <div className="container pb-3">
        <span className="text-sm font-semibold">Assignments</span>
      </div>

      {profile ? (
        <>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <div className="text-lg font-semibold">
                {profile?.class.section.name} {profile?.class.index}
              </div>
              <div className="text-xs text-gray-500">
                {profile?.campus.name} - {profile?.school.name}
              </div>
            </div>

            <Button
              size="sm"
              pill
              color="teal"
              className="cursor-pointer"
              onClick={() =>
                navigate(
                  `/sms/teacher/e-classroom/assignments/create/${profile?.school?.id}/${profile?.campus?.id}/${profile?.class?.id}`
                )
              }
            >
              + Create Assignment
            </Button>
          </div>

          {assignments != null ? (
            assignments.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {assignments.map((a) => (
                  <Card
                    key={a.id}
                    className="flex flex-col justify-between h-full cursor-pointer hover:shadow-lg transition"
                    onClick={() =>
                      navigate(
                        `/sms/teacher/e-classroom/assignment/${a.id}`
                      )
                    }
                  >
                    <div>
                      <h3 className="font-medium">{a.title}</h3>
                      {a.week && (
                        <p className="text-sm text-gray-500 mt-1">
                          Week {a.week}
                        </p>
                      )}
                      <p className="text-sm text-gray-500">
                        Due:{" "}
                        {new Date(a.due_date).toLocaleString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm mt-3">No assignments yet.</p>
            )
          ) : (
            <CircularLoading />
          )}
        </>
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}
