import React from "react";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import CircularLoading from "../../components/CircularLoading";
import ClassroomCard from "./components/ClassRoomCard";

function Classrooms() {
  const { teacherProfiles } = useTeacherProfilesContext();
  
  return(
     
    <div className="md:p-5 p-2">
      <div className="container pb-3 ">
        <span className="text-2xl font-semibold">E-Classrooms</span>
      </div>
            <div className="mt-10">
              <div className="mt-10 w-full">
                {teacherProfiles != null ? (
                  teacherProfiles && teacherProfiles?.class_profiles?.length > 0 ? (
                    <div className="w-full flex flex-row flex-1 flex-wrap gap-2">
                      {teacherProfiles?.class_profiles?.map((profile, index) => (
                        <ClassroomCard classProfile={profile}  school={profile.school} campus={profile.campus} key={profile.school+profile.campus+profile.class.id} />
                      ))}
                    </div>
                  ) : (
                    <div className="mt-5 p-10 rounded-2xl border text-center ">
                      <p>
                        Hi <b>{user.first_name}</b>, <br /> you have not been added to
                        any class yet. <br />
                      </p>
                    </div>
                  )
                ) : (
                  <CircularLoading />
                )}
              </div>
            </div>
      </div>
  )
}

export default Classrooms;
