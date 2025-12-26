import { Check, DirectionsWalk } from "@mui/icons-material";
import { getDistance } from "geolib";
import { useEffect, useState } from "react";
import { useGeolocated } from "react-geolocated";
import toast from "react-hot-toast";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTeacherSchoolProfilesContext } from "../../contexts/teacher/TeacherSchoolProfilesContext";
import { submitRequest } from "../../utils/submitRequest";
import AttendanceItem from "./components/AttendanceItem";

export default function MarkAttendance() {
  const { isLoading, setIsLoading } = useLoadingContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const { width: UIWidth, ref: UIRef } = useResizeObserver();
  const [attendanceTargets, setAttendanceTargets] = useState(null);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [attendances, setAttendances] = useState([]);
  const [filteredAttendances, setFilteredAttendances] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [btnDisabled, setBtnDisabled] = useState(true);

  const [form, setForm] = useState({
    target_id: "",
    target_type: "", // "campus" | "school"
  });

  document.title = "Attendance - SchoolMummy";

  const { coords, isGeolocationEnabled, getPosition } = useGeolocated({
    positionOptions: { enableHighAccuracy: true },
    watchPosition: true,
    suppressLocationOnMount: true,
  });

  /* ---------------------------------------------
   BUILD ATTENDANCE TARGETS
  ----------------------------------------------*/
  useEffect(() => {
    if (teacherSchoolProfiles == null) return;
    if (!teacherSchoolProfiles?.length) setAttendanceTargets(false);

    const targets = teacherSchoolProfiles.flatMap((profile) => {
      const campusProfiles = Array.isArray(profile.campus_profiles)
        ? profile.campus_profiles
        : [];

      // ─────────────────────────────────────────
      // Teacher belongs to specific campuses
      // ─────────────────────────────────────────
      if (campusProfiles.length > 0) {
        return campusProfiles.map((cp) => ({
          id: cp.campus.id,
          name: cp.campus.name,
          type: "campus",
          latitude: cp.campus.latitude,
          longitude: cp.campus.longitude,
        }));
      }

      // ─────────────────────────────────────────
      // School has no campuses → school attendance
      // ─────────────────────────────────────────
      return [
        {
          id: profile.school.id,
          name: profile.school.name,
          type: "school",
          latitude: profile.school.latitude,
          longitude: profile.school.longitude,
        },
      ];
    });

    setAttendanceTargets(targets);
  }, [teacherSchoolProfiles]);

  /* ---------------------------------------------
   HANDLE TARGET CHANGE
  ----------------------------------------------*/
  useEffect(() => {
    if (!form.target_id) return;

    const target = attendanceTargets.find((t) => t.id === form.target_id);

    setSelectedTarget(target || null);
    setAttendances([]);
    setFilteredAttendances([]);
    setTodayAttendance(null);

    if (!(target?.latitude && target?.longitude)) {
      toast.error("Attendance location not configured. Contact admin");
    }
  }, [form.target_id, attendanceTargets]);

  /* ---------------------------------------------
   ENABLE BUTTON
  ----------------------------------------------*/
  useEffect(() => {
    setBtnDisabled(!(coords?.latitude && coords?.longitude && form.target_id));
  }, [coords, form.target_id]);

  /* ---------------------------------------------
   GET LOCATION
  ----------------------------------------------*/
  useEffect(() => {
    if (isGeolocationEnabled) getPosition();
  }, [isGeolocationEnabled]);

  /* ---------------------------------------------
   FETCH ATTENDANCES
  ----------------------------------------------*/
  useEffect(() => {
    if (!form.target_id || !form.target_type) return;

    submitRequest({
      url:
        form.target_type === "campus"
          ? "/attendance/campus"
          : "/attendance/school",
      method: "GET",
      params:
        form.target_type === "campus"
          ? { campus_id: form.target_id }
          : { school_id: form.target_id },
      onSuccess: (res) => setAttendances(res.attendances || []),
      onError: (err) =>
        toast.error(err?.error || "Failed to fetch attendances"),
    });
  }, [form.target_id, form.target_type]);

  /* ---------------------------------------------
   FILTER ATTENDANCES
  ----------------------------------------------*/
  useEffect(() => {
    if (!selectedTarget || !attendances.length) return;

    setFilteredAttendances(
      attendances.filter((a) =>
        selectedTarget.type === "campus"
          ? a.campus === selectedTarget.id
          : a.school === selectedTarget.id
      )
    );
  }, [attendances, selectedTarget]);

  /* ---------------------------------------------
   TODAY ATTENDANCE
  ----------------------------------------------*/
  useEffect(() => {
    if (!filteredAttendances.length) return;

    const today = filteredAttendances.find(
      (a) =>
        new Date(a.clock_in_date_time).toLocaleDateString() ===
        new Date().toLocaleDateString()
    );

    setTodayAttendance(today || null);
  }, [filteredAttendances]);

  /* ---------------------------------------------
   SUBMIT ATTENDANCE
  ----------------------------------------------*/
  const submitMarkAttendance = async () => {
    if (!coords || !selectedTarget) {
      toast.error("Unable to determine location");
      return;
    }

    const distance = getDistance(
      {
        latitude: selectedTarget.latitude,
        longitude: selectedTarget.longitude,
      },
      {
        latitude: coords.latitude,
        longitude: coords.longitude,
      }
    );

    if (distance > 15) {
      toast.error(
        "Couldn't clock in or out. Make sure you are within school premises."
      );
      return;
    }

    await submitRequest({
      url:
        form.target_type === "campus"
          ? "/attendance/campus"
          : "/attendance/school",
      method: "POST",
      data:
        form.target_type === "campus"
          ? { campus_id: form.target_id }
          : { school_id: form.target_id },
      setIsLoading,
      onSuccess: (res) => {
        setAttendances(res.attendances || []);
        toast.success(res.message || "Attendance marked successfully");
      },
      onError: (err) => toast.error(err?.error || "Attendance failed"),
      onFinally: () => setIsLoading(false),
    });
  };

  /* ---------------------------------------------
   RENDER
  ----------------------------------------------*/
  if (attendanceTargets == null) return <CircularLoading />;
  else if (!attendanceTargets.length)
    return <p className="p-2">You have not been added to any school yet </p>;

  return (
    <section className="relative md:p-5 p-3" ref={UIRef}>
      <span className="text-gray-600 text-sm">Mark Attendance</span>

      <div className="mt-5 md:w-md">
        <CustomSelect
          label="Select Location"
          options={attendanceTargets.map((t) => ({
            value: t.id,
            title: t.name,
          }))}
          value={form.target_id}
          onChange={(value) => {
            const target = attendanceTargets.find((t) => t.id === value);
            setForm({
              target_id: value,
              target_type: target?.type,
            });
          }}
        />
      </div>

      {selectedTarget && (
        <>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-5">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs uppercase bg-gray-50 text-center">
                <tr>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Time In</th>
                  <th className="px-6 py-3">Time Out</th>
                </tr>
              </thead>
              <tbody>
                {filteredAttendances.length ? (
                  filteredAttendances.map((a) => (
                    <AttendanceItem key={a.id} attendance={a} />
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center p-5">
                      No attendances to display
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {selectedTarget.latitude && selectedTarget.longitude && (
            <div style={{ width: UIWidth }} className="fixed bottom-5 flex justify-end">
                <button
                  disabled={
                    btnDisabled || todayAttendance?.is_clocked_out || isLoading
                  }
                  onClick={submitMarkAttendance}
                  className={`flex items-center justify-center cursor-pointer rounded-full h-12 w-12 shadow-lg ${
                    btnDisabled || todayAttendance?.is_clocked_out
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-black hover:bg-gray-800"
                  }`}
                >
                  {isLoading ? (
                    <span className="animate-spin text-white">⏳</span>
                  ) : todayAttendance ? (
                    !todayAttendance?.is_clocked_out ? (
                      <DirectionsWalk
                        fontSize="large"
                        className="scale-x-[-1]"
                        htmlColor="#fff"
                      />
                    ) : (
                      <Check fontSize="large" htmlColor="#fff" />
                    )
                  ) : (
                    <DirectionsWalk fontSize="large" htmlColor="#fff" />
                  )}
                </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
