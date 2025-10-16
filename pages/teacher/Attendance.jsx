import { Check, DirectionsWalk } from "@mui/icons-material";
import { getDistance } from "geolib";
import { useEffect, useState } from "react";
import { useGeolocated } from "react-geolocated";
import AttendanceItem from "../../components/AttendanceItem";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

function Attendance() {
  const { setConfirmStatus } = useConfirmContext();
  const [markAttendanceForm, setMarkAttendanceForm] = useState({
    longitude: "",
    latitude: "",
    campus_id: "",
  });

  const { schoolProfiles } = useSchoolProfilesContext();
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
  document.title = 'Attendance - SchoolMummy'
  useEffect(() => {
    if (schoolProfiles) {
      schoolProfiles?.forEach((profile) => {
        setCampuses(() =>
          profile.teacher_campus_profiles
            .filter(
              (profile, _) =>
                profile.campus.latitude && profile.campus.longitude
            )
            .map((profile, _) => profile.campus)
        );
      });
    }
  }, [schoolProfiles]);
  console.log(schoolProfiles)

  useEffect(() => {
    if (campuses) {
      setCampusesList(() => ({
        options: campuses.map((campus) => ({
          value: campus.id,
          title: campus.name,
        })),
      }));
    }
  }, [campuses]);

  useEffect(() => {
    if (markAttendanceForm.campus_id) {
      setSelectedCampus(
        () =>
          campuses.filter(
            (campus, _) => campus.id == markAttendanceForm.campus_id
          )[0]
      );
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
    GET({ url: "/attendance/attendances" })
      .then((response) => {
        if (response.status == "success") {
          setAttendances(() => response.attendances);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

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

      if (distance <= 20) {
        POST({
          url: "/attendance/attendances",
          body: { campus_id: markAttendanceForm.campus_id },
        })
          .then((response) => {
            setIsLoading(() => false);
            if (response["status"] == "success") {
              setAttendances(() => response.attendances);
              toastMessage("success", response.message);
            } else if (response["status"] == "error") {
              toastMessage("error", response["error"]);
            }
          })
          .catch((error) => {
            toastMessage("error", error);
            setIsLoading(() => false);
          });
      } else
        toastMessage(
          "error",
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
      {
        campusesList != null ? (
          <>
      <div className="mt-20">
        <div className="md:w-md">
          <CustomSelect
            options={campusesList}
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
          {todayAttendance ? (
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
          </>
        ):
        <CircularLoading />
      }
    </section>
  );
}

export default Attendance;
