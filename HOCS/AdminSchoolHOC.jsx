import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import InfoCard from "../components/InfoCard";
import NotFound from "../components/NotFound";
import { useSchoolsContext } from "../contexts/business/school/schoolsContext";
import { useTeacherSchoolProfilesContext } from "../contexts/teacher/TeacherSchoolProfilesContext";
import { useUserContext } from "../contexts/UserContext";
import { submitRequest } from "../utils/submitRequest";

export default function AdminSchoolHOC() {
  const { sid } = useParams();

  const { schools } = useSchoolsContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const { user } = useUserContext();

  const [school, setSchool] = useState(null);

  useEffect(() => {
    if (!sid || !schools?.length || !user || !teacherSchoolProfiles) return;

    const targetSchool = schools.find((s) => String(s.id) === String(sid));

    if (!targetSchool) {
      setSchool(false);
      return;
    }

    const isOwner = String(targetSchool.user?.id) === String(user.id);

    const isAdminTeacher = teacherSchoolProfiles?.some(
      (profile) =>
        String(profile.school?.id) === String(sid) && profile.is_admin === true
    );

    if (isOwner || isAdminTeacher) {
      submitRequest({
        url: "/academy/school-profile",
        params: {
          school_id: targetSchool.id,
        },
        method: "GET",
        onSuccess: (res) => {
          if (res.status == "success") {
            setSchool({ ...targetSchool, ...res.profile });
          } else {
            setSchool(targetSchool);
          }
        },
        onError: (res) => {
          setSchool(targetSchool);
        },
      });
    } else {
      setSchool(false);
    }
  }, [sid, schools, teacherSchoolProfiles, user]);

  if (school === null) return <CircularLoading />;

  if (school === false) return <NotFound />;

  return !school.unpaid_invoices ? (
    <Outlet
      context={{
        school,
        setSchool,
      }}
    />
  ) : (
    <div className="p-2">
      <InfoCard
        status="warning"
        message="Hello there! It seems this school's subscription has expired. Kindly check the invoice section and make payment to continue usage."
      />
    </div>
  );
}
