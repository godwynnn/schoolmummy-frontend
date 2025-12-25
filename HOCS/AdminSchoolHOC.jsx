import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import InfoCard from "../components/InfoCard";
import NotFound from "../components/NotFound";
import { useTeacherSchoolProfilesContext } from "../contexts/teacher/TeacherSchoolProfilesContext";
import { useUserContext } from "../contexts/UserContext";
import { submitRequest } from "../utils/submitRequest";

export default function AdminSchoolHOC() {
  const { sid } = useParams();

  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const { user } = useUserContext();

  const [school, setSchool] = useState(null);
  const [isAdmin, setIsAdmin] = useState(null);

  useEffect(() => {
    if (!user || !school || !teacherSchoolProfiles) return;

    setIsAdmin(
      String(school.user?.id) === String(user.id) ||
        teacherSchoolProfiles?.some(
          (profile) =>
            String(profile.school?.id) === String(sid) &&
            profile.is_admin === true
        )
    );
  }, [teacherSchoolProfiles, school, user]);

  const getSchool = () => {
    submitRequest({
      url: "/academy/school-profile",
      params: {
        school_id: sid,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setSchool(res.profile);
        } else {
          setSchool(false);
        }
      },
      onError: (res) => {
        setSchool(false);
      },
    });
  };
  useEffect(() => {
    if (!sid) return;
    getSchool();
  }, [sid]);

  if (school === null || isAdmin === null) return <CircularLoading />;

  if (school === false) return <NotFound />;
  if (isAdmin === false) return <NotFound />;

  return !school.unpaid_invoices ? (
    <Outlet
      context={{
        school,
        setSchool,
        getSchool,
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
