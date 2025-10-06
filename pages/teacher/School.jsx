import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import InfoCard from "../../components/InfoCard";
import CampusCard from "../../components/teacher/CampusCard";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";

function School() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;
  document.title = `${school?.name || ""}  - SchoolMummy`;

  useEffect(() => {
    if (teacherProfiles) {
      setSchool(
        (_) =>
          teacherProfiles.school_profiles.filter(
            (schoolProfile) => schoolProfile.school.id == schoolId
          )[0]
      );
    }
  }, [teacherProfiles]);

  return (
    <div className="md:p-5 p-2">
      <div className="container pb-3 ">
        <span className="text-md font-semibold">School</span>
        <p className="text-2xl">
          <span className="font-semibold">{school?.name}</span>
        </p>
      </div>

      {school ? (
        !school.unpaid_invoices ? (
          school.campuses?.length > 0 ? (
            <div className="w-full flex flex-wrap gap-5 mt-10">
              {school.campuses.map((campus) => (
                <CampusCard key={campus.id} campus={campus.campus} />
              ))}
            </div>
          ) : (
            <>
              <div className="text-center">
                <p>You have not been added to a campus yet.</p>
                <p>Contact School administrator</p>
              </div>
            </>
          )
        ) : (
          <InfoCard
            status={"warning"}
            message={
              "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
            }
          />
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default School;
