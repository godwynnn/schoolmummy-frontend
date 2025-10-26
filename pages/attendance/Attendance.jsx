import { Check, DirectionsWalk } from "@mui/icons-material";
import { getDistance } from "geolib";
import { useEffect, useState } from "react";
import { useGeolocated } from "react-geolocated";
import toast from "react-hot-toast";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { POST } from "../../utils/request";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import AttendanceItem from "./components/AttendanceItem";

function Attendance() {
  const { setConfirmStatus } = useConfirmContext();
  const [markAttendanceForm, setMarkAttendanceForm] = useState({
    longitude: "",
    latitude: "",
    campus_id: "",
  });

  const [teacherSchoolProfiles, setTeacherSchoolProfiles] = useState();
  const [campuses, setCampuses] = useState("");
  //   const [isLoading, setLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(true);
  const [distance, setDistance] = useState(100000);
  const [selectedCampus, setSelectedCampus] = useState("");
  const [campusesList, setCampusesList] = useState(null);
  const [attendances, setAttendances] = useState("");
  const [filteredAttendances, setFilteredAttendances] = useState("");
  const [todayAttendance, setTodayAttendance] = useState("");
  const { setIsLoading } = useLoadingContext();
  const { schoolProfiles } = useSchoolProfilesContext();
  document.title = "Attendance - SchoolMummy";

  useEffect(() => {
    if (teacherSchoolProfiles && schoolProfiles) {
      teacherSchoolProfiles?.forEach((profile) => {
        let schoolProfile = schoolProfiles.find(
          (sp) => sp.id == profile.school
        );
        setCampuses(() =>
          profile.teacher_campus_profiles.map((profile, _) =>
            schoolProfile.campuses.find((cp) => cp.id == profile.campus)
          )
        );
      });
    }
  }, [teacherSchoolProfiles, schoolProfiles]);
  useEffect(() => {
    submitRequest({
      url: "/academy/teacher-school-profile",
      method: "GET",
      setIsLoading,
      onSuccess: (response) => {
        setTeacherSchoolProfiles(() => response.profiles);
      },
      onError: (err) => {
        toastMessage(err?.error || "Failed to get teacher profiles");
      },
    });
  }, []);

  useEffect(() => {
    if (campuses && schoolProfiles) {
      setCampusesList(() =>
        campuses.map((c) => {
          let campus = schoolProfiles
            ?.find((sp) => sp.id == c.school)
            .campuses.find((sc) => sc.id == c.id);
          return {
            value: campus.id,
            title: campus.name,
          };
        })
      );
    }
    else setCampusesList([])
  }, [campuses, schoolProfiles]);

  useEffect(() => {
    if (markAttendanceForm.campus_id) {
      let campus = campuses.find(
        (campus, _) => campus.id == markAttendanceForm.campus_id
      );
      setSelectedCampus(() => campus);
      setFilteredAttendances(null);
      setAttendances(null);
      setTodayAttendance(null);
      !(campus.longitude && campus.latitude) &&
        toast.error("Campus attendance not setup");
    }
  }, [markAttendanceForm.campus_id]);

  const { coords, isGeolocationAvailable, isGeolocationEnabled, getPosition } =
    useGeolocated({
      positionOptions: {
        enableHighAccuracy: true,
      },
      watchPosition: true,
      userDecisionTimeout: 5000,
      suppressLocationOnMount: true,
    });

  useEffect(() => {
    if (coords?.latitude && coords?.longitude && markAttendanceForm.campus_id) {
      setBtnDisabled(() => false);
    } else setBtnDisabled(() => true);
  }, [coords, markAttendanceForm.campus_id]);

  useEffect(() => {
    getPosition();
  }, [isGeolocationEnabled]);

  useEffect(() => {
    if (markAttendanceForm.campus_id) {
      submitRequest({
        url: "/attendance/campus",
        method: "GET",
        params: { campus_id: markAttendanceForm.campus_id },
      })
        .then((response) => {
          if (response.status == "success") {
            setAttendances(() => response.attendances);
          } else if (response.error) {
            toast.error(response.error);
          }
        })
        .catch((error) => {
          toast.error(error);
        });
    }
  }, [markAttendanceForm.campus_id]);

  useEffect(() => {
    if (attendances) {
      setFilteredAttendances(() =>
        attendances?.filter(
          (attendance, _) => attendance.campus == selectedCampus.id
        )
      );
    }
  }, [selectedCampus, attendances]);

  useEffect(() => {
    if (filteredAttendances) {
      setTodayAttendance(
        () =>
          filteredAttendances.filter(
            (attendance, _) =>
              new Date(attendance.clock_in_date_time).toLocaleDateString() ==
              new Date().toLocaleDateString()
          )[0]
      );
    }
  }, [filteredAttendances, attendances, selectedCampus]);

  const submitMarkAttendance = () => {
    if (coords?.longitude && coords?.latitude && markAttendanceForm.campus_id) {
      let distance = getDistance(
        {
          latitude: selectedCampus.latitude,
          longitude: selectedCampus.longitude,
        },
        {
          latitude: coords.latitude,
          longitude: coords.longitude,
        }
      );

      if (distance <= 15) {
        POST({
          url: "/attendance/campus",
          body: { campus_id: markAttendanceForm.campus_id },
        })
          .then((response) => {
            setIsLoading(() => false);
            if (response["status"] == "success") {
              setAttendances(() => response.attendances);
              toast.success(response.message);
            } else if (response["status"] == "error") {
              toast.error(response["error"]);
            }
          })
          .catch((error) => {
            toast.error(error);
            setIsLoading(() => false);
          });
      } else
        toast.error(
          "Couldn't clock in or out. Make sure you are within School Premises"
        );
    }
  };
  const acceptLocationPermision = () => {
    setConfirmStatus(() => ({
      onAccept: submitMarkAttendance,
      isOpen: true,
      title: "Location Permision Needed",
      message: (
        <p>
          We need your Permision to access your location. This is required to
          continue with this action.
        </p>
      ),
      status: "danger",
    }));
  };
  return (
    <section className="relative md:p-5 p-3">
      <div className="container">
        <span className="text-2xl font-semibold">Attendance</span>
      </div>
      {campusesList != null ? (
        <>
          <div className="mt-20">
            <div className="md:w-md">
              <CustomSelect
                options={campusesList}
                value={markAttendanceForm.campus_id}
                onChange={(value) => {
                  setMarkAttendanceForm((current) => ({
                    ...current,
                    campus_id: value,
                  }));
                }}
                label={"Select Campus"}
                searchPlaceholder="Search Campus"
              />
            </div>
          </div>
          {selectedCampus ? (
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-5">
              <table className="w-full text-sm text-left rtl:text-right text-gray-500  mt-5">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50   text-center">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Time In
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Time Out
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAttendances?.length > 0 ? (
                    filteredAttendances.map((attendance, _) => (
                      <AttendanceItem attendance={attendance} />
                    ))
                  ) : (
                    <tr className="">
                      <td className="text-center p-5" colSpan={8}>
                        No Attendances to display for the selected Campus
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center p-10 border rounded-md mt-10">
              <p>Select a Campus to populate attendances</p>
            </div>
          )}
            {selectedCampus?.longitude &&
            selectedCampus?.latitude &&
          <div className="fixed right-[20px] bottom-[60px] sm:mr-10">
            <div
              className={`flex items-center justify-center rounded-full ${
                btnDisabled || todayAttendance?.is_clocked_out
                  ? "bg-gray-500"
                  : "bg-black hover:bg-gray-800"
              } 
           cursor-pointer h-12 w-12 shadow-lg`}
              title={`${
                !todayAttendance?.is_clocked_in
                  ? "Clock In"
                  : !todayAttendance?.is_clocked_out
                  ? "Clock Out"
                  : ""
              }`}
              onClick={() => {
                (!todayAttendance?.is_clocked_out ||
                  !todayAttendance?.is_clocked_in) &&
                  submitMarkAttendance();
              }}
            >
              {
              todayAttendance ? (
                !todayAttendance?.is_clocked_out ? (
                  <DirectionsWalk
                    fontSize={"large"}
                    className="scale-x-[-1]"
                    htmlColor="#ffffff"
                  />
                ) : !todayAttendance?.is_clocked_in ? (
                  <DirectionsWalk fontSize={"large"} htmlColor="#ffffff" />
                ) : (
                  <Check fontSize={"large"} htmlColor="#ffffff" />
                )
              ) : (
                <DirectionsWalk fontSize={"large"} htmlColor="#ffffff" />
              )}
            </div>
              
          </div>
              }
        </>
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}

export default Attendance;
