import { Check, DirectionsWalk } from "@mui/icons-material";
import { getDistance } from "geolib";
import { useEffect, useState } from "react";
import { useGeolocated } from "react-geolocated";
import toast from "react-hot-toast";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import AttendanceItem from "./components/AttendanceItem";

export default function MarkAttendance() {
  const { setConfirmStatus } = useConfirmContext();
  const {isLoading, setIsLoading } = useLoadingContext();
  const { schoolProfiles } = useSchoolProfilesContext();

  const [teacherSchoolProfiles, setTeacherSchoolProfiles] = useState([]);
  const [campuses, setCampuses] = useState([]);
  const [campusesList, setCampusesList] = useState([]);
  const [selectedCampus, setSelectedCampus] = useState(null);
  const [markAttendanceForm, setMarkAttendanceForm] = useState({
    campus_id: "",
    latitude: "",
    longitude: "",
  });

  const [attendances, setAttendances] = useState([]);
  const [filteredAttendances, setFilteredAttendances] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [btnDisabled, setBtnDisabled] = useState(true);

  document.title = "Attendance - SchoolMummy";

  const { coords, isGeolocationEnabled, getPosition } = useGeolocated({
    positionOptions: { enableHighAccuracy: true },
    watchPosition: true,
    suppressLocationOnMount: true,
  });

  // Fetch teacher profiles
  useEffect(() => {
    submitRequest({
      url: "/academy/teacher-school-profile",
      method: "GET",
      setIsLoading,
      onSuccess: (response) => setTeacherSchoolProfiles(response.profiles),
      onError: (err) =>
        toastMessage(err?.error || "Failed to get teacher profiles"),
    });
  }, []);

  // Map teacher profiles to campuses
  useEffect(() => {
    if (teacherSchoolProfiles.length && schoolProfiles?.length) {
      const mappedCampuses = teacherSchoolProfiles.flatMap((profile) => {
        const schoolProfile = schoolProfiles.find(
          (sp) => sp.id === profile.school
        );
        return (
          profile.teacher_campus_profiles.map((tcp) =>
            schoolProfile?.campuses.find((cp) => cp.id === tcp.campus)
          ) || []
        );
      });
      setCampuses(mappedCampuses.filter(Boolean));
    }
  }, [teacherSchoolProfiles, schoolProfiles]);


  // Build select options
  useEffect(() => {
    if (campuses.length) {
      const options = campuses.map((c) => ({
        value: c.id,
        title: c.name,
      }));
      setCampusesList(options);
    } else {
      setCampusesList([]);
    }
  }, [campuses]);

  // Handle campus change
  useEffect(() => {
    if (markAttendanceForm.campus_id) {
      const campus = campuses.find((c) => c.id === markAttendanceForm.campus_id);
      setSelectedCampus(campus || null);
      setAttendances([]);
      setFilteredAttendances([]);
      setTodayAttendance(null);

      if (!(campus?.longitude && campus?.latitude)) {
        toast.error("Campus attendance not setup");
      }
    }
  }, [markAttendanceForm.campus_id]);

  // Enable button when location + campus are available
  useEffect(() => {
    setBtnDisabled(!(coords?.latitude && coords?.longitude && markAttendanceForm.campus_id));
  }, [coords, markAttendanceForm.campus_id]);

  // Get location once
  useEffect(() => {
    if (isGeolocationEnabled) getPosition();
  }, [isGeolocationEnabled]);

  // Fetch attendances
  useEffect(() => {
    if (!markAttendanceForm.campus_id) return;
    submitRequest({
      url: "/attendance/campus",
      method: "GET",
      params: { campus_id: markAttendanceForm.campus_id },
      onSuccess: (res) => setAttendances(res.attendances || []),
      onError: (err) => toast.error(err?.error || "Failed to fetch attendances"),
    });
  }, [markAttendanceForm.campus_id]);

  // Filter attendances by campus
  useEffect(() => {
    if (attendances.length && selectedCampus) {
      setFilteredAttendances(
        attendances.filter((a) => a.campus === selectedCampus.id)
      );
    }
  }, [attendances, selectedCampus]);

  // Get today’s attendance
  useEffect(() => {
    if (filteredAttendances.length) {
      const today = filteredAttendances.find(
        (a) =>
          new Date(a.clock_in_date_time).toLocaleDateString() ===
          new Date().toLocaleDateString()
      );
      setTodayAttendance(today || null);
    }
  }, [filteredAttendances]);

  // Submit attendance
  const submitMarkAttendance = async () => {
    if (!coords || !selectedCampus) {
      toast.error("Unable to determine location or campus");
      return;
    }

    const distance = getDistance(
      {
        latitude: selectedCampus.latitude,
        longitude: selectedCampus.longitude,
      },
      {
        latitude: coords.latitude,
        longitude: coords.longitude,
      }
    );

    if (distance > 15) {
      toast.error(
        "Couldn't clock in or out. Make sure you are within School Premises."
      );
      return;
    }

    await submitRequest({
      url: "/attendance/campus",
      method: "POST",
      data: { campus_id: markAttendanceForm.campus_id },
      setIsLoading,
      onSuccess: (response) => {
        setAttendances(response.attendances || []);
        toast.success(response.message || "Attendance marked successfully");
      },
      onError: (err) => toast.error(err?.error || "Attendance failed"),
      onFinally: () => setIsLoading(false),
    });
  };

  return (
    <section className="relative md:p-5 p-3">
      <div className="container">
        <span className="text-gray-600 text-sm">Mark Attendance</span>
      </div>

      {campusesList ? (
        <>
          <div className="mt-20 md:w-md">
            <CustomSelect
              options={campusesList}
              value={markAttendanceForm.campus_id}
              onChange={(value) =>
                setMarkAttendanceForm((prev) => ({ ...prev, campus_id: value }))
              }
              label="Select Campus"
              searchPlaceholder="Search Campus"
            />
          </div>

          {selectedCampus ? (
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-5">
              <table className="w-full text-sm text-left text-gray-500 mt-5">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 text-center">
                  <tr>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Time In</th>
                    <th className="px-6 py-3">Time Out</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAttendances?.length > 0 ? (
                    filteredAttendances.map((attendance) => (
                      <AttendanceItem key={attendance.id} attendance={attendance} />
                    ))
                  ) : (
                    <tr>
                      <td className="text-center p-5" colSpan={8}>
                        No Attendances to display for the selected Campus
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center p-10 border rounded-md mt-10 border-gray-100">
              <p>Select a Campus to populate attendances</p>
            </div>
          )}

          {selectedCampus?.longitude && selectedCampus?.latitude && (
            <div className="fixed right-5 bottom-[60px] sm:mr-10">
              <button
                disabled={btnDisabled || todayAttendance?.is_clocked_out || isLoading}
                onClick={() => {
                  if (
                    !btnDisabled &&
                    (!todayAttendance?.is_clocked_out || !todayAttendance?.is_clocked_in)
                  ) {
                    submitMarkAttendance();
                  }
                }}
                className={`flex items-center justify-center rounded-full h-12 w-12 shadow-lg transition-all ${
                  btnDisabled || todayAttendance?.is_clocked_out
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-black hover:bg-gray-800 cursor-pointer"
                }`}
                title={
                  !todayAttendance?.is_clocked_in
                    ? "Clock In"
                    : !todayAttendance?.is_clocked_out
                    ? "Clock Out"
                    : ""
                }
              >
                {isLoading ? (
                  <svg
                    className="animate-spin text-white h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                ) : todayAttendance ? (
                  !todayAttendance?.is_clocked_out ? (
                    <DirectionsWalk
                      fontSize="large"
                      className="scale-x-[-1]"
                      htmlColor="#ffffff"
                    />
                  ) : !todayAttendance?.is_clocked_in ? (
                    <DirectionsWalk fontSize="large" htmlColor="#ffffff" />
                  ) : (
                    <Check fontSize="large" htmlColor="#ffffff" />
                  )
                ) : (
                  <DirectionsWalk fontSize="large" htmlColor="#ffffff" />
                )}
              </button>
            </div>
          )}
        </>
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}
