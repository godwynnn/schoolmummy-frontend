import { CompareArrows } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { useGeolocated } from "react-geolocated";
import { UseConfirmContext } from "../../contexts/ConfirmDialogContext";
import Select from "../../components/Select";
import { useSchoolProfilesContext } from "../../contexts/teacher/SchoolProfilesContext";
import { getDistance, getPreciseDistance } from "geolib";
import CircularLoading from "../../components/CircularLoading";
import toastMessage from "../../utils/toast";

function Attendance() {
  const { setConfirmStatus } = UseConfirmContext();
  const [markAttendanceForm, setMarkAttendanceForm] = useState({
    longitude: "",
    latitude: "",
    campus_id: "",
  });

  const { schoolProfiles } = useSchoolProfilesContext();
  const [campuses, setCampuses] = useState("");
  const [isLoading, setLoading] = useState(false);
  const [askPermission, setAskPermission] = useState(false);
  const [distance, setDistance] = useState(100000);
  const [selectedCampus, setSelectedCampus] = useState("");
  const [campusesList, setCampusesList] = useState("");

  useEffect(() => {
    if (schoolProfiles?.campus_profiles) {
      setCampuses(() =>
        schoolProfiles.campus_profiles.map((profile, _) => profile.campus)
      );
    }
  }, [schoolProfiles]);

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

  //   useEffect(() => {
  //     if (coords?.longitude && coords?.latitude && selectedCampus) {
  //       setDistance(() =>
  //         getDistance(
  //           {
  //             latitude: selectedCampus.latitude,
  //             longitude: selectedCampus.longitude,
  //           },
  //           {
  //             latitude: coords.latitude,
  //             longitude: coords.longitude,
  //           }
  //         )
  //       );
  //     }
  //   }, [coords, selectedCampus, markAttendanceForm.campus_id]);

  useEffect(() => {
    getPosition();
  }, [isGeolocationEnabled]);

  const submitMarkAttendance = () => {
    if (coords?.longitude && coords?.latitude && selectedCampus) {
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

      if (distance <= 30) {
        toastMessage("success", "You clocked in succcessfully");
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
    <section className="relative">
      <div className="container pb-3 ">
        <span className="text-lg rounded-full p-1 text-xs bg-gray-200 px-3 font-semibold">
          /Attendance
        </span>
      </div>
      <div>
        <div className="w-max">
          <Select
            options={campusesList}
            onChange={(value) => {
              setMarkAttendanceForm((current) => ({
                ...current,
                campus_id: value,
              }));
            }}
            title={"Select Campus"}
            searchPlaceholder="Search Campus"
          />
        </div>
      </div>

      <div className="fixed right-[20px] bottom-[60px] sm:mr-10">
        <div
          className="flex items-center justify-center rounded-full bg-black hover:bg-gray-800 cursor-pointer h-12 w-12 shadow shadow-lg"
          title="Clock In or Out"
          onClick={() => {
            // setLoading(() => true);
            // getPosition();
            submitMarkAttendance();
          }}
        >
          <CompareArrows fontSize={"large"} htmlColor="#ffffff" />
          {isLoading && <CircularLoading className={"absolute"} />}
        </div>
      </div>
    </section>
  );
}

export default Attendance;
