import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import InfoCard from "../components/InfoCard";
import NotFound from "../components/NotFound";
import { useTeacherSchoolProfilesContext } from "../contexts/teacher/TeacherSchoolProfilesContext";
import { useUserContext } from "../contexts/UserContext";
import { submitRequest } from "../utils/submitRequest";

export default function AdminSchoolHOC() {
  const { sid, cid } = useParams();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const { user } = useUserContext();

  const [school, setSchool] = useState(null);
  const [isAdmin, setIsAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch school data
  const getSchool = () => {
    submitRequest({
      url: "/academy/school-profile",
      params: { school_id: sid },
      method: "GET",
      onSuccess: (res) => {
        if (res.status === "success") {
          setSchool(res.profile);
        } else {
          setSchool(false);
        }
      },
      onError: () => setSchool(false),
    });
  };

  // Fetch school only once when sid changes
  useEffect(() => {
    if (sid && school === null) {
      getSchool();
    }
  }, [sid, school]);

  // Compute admin status once school and profiles are loaded
  useEffect(() => {
    if (!user || !school || !teacherSchoolProfiles) return;

    const admin =
      String(school.user?.id) === String(user.id) ||
      school.staffs.some(
        (staff) =>
          staff.user.id == user.id &&
          staff.roles.some((role) => role.code == "ADMIN"),
      ) ||
      school.campus_admins.some(
        (profile) => profile.is_admin && cid == profile.campus.id,
      );

    // Only update state if changed to avoid re-renders
    setIsAdmin((prev) => (prev !== admin ? admin : prev));
  }, [teacherSchoolProfiles, school, user, sid]);

  // Manage loading state
  useEffect(() => {
    if (school !== null && isAdmin !== null) {
      setLoading(false);
    }
  }, [school, isAdmin]);

  /* ---------- RENDER ---------- */
  if (loading) return <CircularLoading />;

  if (school === false || isAdmin === false) return <NotFound />;

  if (school.unpaid_invoices) {
    return (
      <div className="p-2">
        <InfoCard
          status="warning"
          message="Hello there! It seems this school's subscription has expired. Kindly check the invoice section and make payment to continue usage."
        />
      </div>
    );
  }

  // Safe to render child routes
  return (
    <Outlet
      context={{
        school,
        setSchool,
        getSchool,
      }}
    />
  );
}
