import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import Select from "../../components/Select";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSectionsContext } from "../../contexts/admin/SectionsContext";
import { UseConfirmContext } from "../../contexts/ConfirmDialogContext";

function SetCampusLocation() {
  const {
    setModalStatus,
  } = useModalContext();
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.sid;
  const {setSchools} = useSchoolsContext()

  const [setCampusLocationForm, setSetCampusLocationForm] = useState({
    longitude: "",
    latitude: "",
    school: schoolId,
    campus_id: campusId,
  });

  const { coords, isGeolocationAvailable, isGeolocationEnabled, getPosition } =
    useGeolocated({
      positionOptions: {
        enableHighAccuracy: true,
      },
      watchPosition: true,
      userDecisionTimeout: 5000,
      suppressLocationOnMount: true,
    });

  // useEffect(() => {
  //   if (schools) {
  //     setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
  //   }
  // }, [schools]);

  useEffect(() => {
    setModalStatus(() => ({
      onAccept: getPosition,
      isOpen: true,
      title:
        "Important Notice: Location Permission Requirement for Clock In/Out",
      content: (
        <div>
          <p>
            To ensure accurate and secure location-based{" "}
            <strong>clock in and clock out </strong>
            for students and staff at your school, you are required to{" "}
            <strong>grant location permission</strong> on this web application.
            Granting this permission allows the system to confirm that teachers
            and students are physically present at the designated school
            location when clocking in or out. This enhances accountability and
            prevents misuse. For best accuracy,{" "}
            <strong>this action must be performed using a mobile phone</strong>,
            not a laptop. Mobile devices are equipped with GPS technology that
            provides precise location data, while laptops typically rely on less
            accurate methods like IP-based location or Wi-Fi triangulation. We
            appreciate your cooperation in helping us maintain reliable
            attendance records.
          </p>
          <div className="mt-5 text-center">
            <Button text={'Grant Permission'} onClick={()=>{
              setModalStatus(()=>({isOpen:false}))
              getPosition()}} />
          </div>
        </div>
      ),
      status: "danger",
    }));
  }, []);

  useEffect(() => {
    // alert(coords.longitude);
    if (coords?.longitude && coords?.latitude) {
      setSetCampusLocationForm((current) => ({
        ...current,
        longitude: coords?.longitude,
        latitude: coords?.latitude,
      }));
    }
  }, [coords]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(setCampusLocationForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [setCampusLocationForm]);

  const submitsetCampusLocationForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    PUT({
      url: "/admin/campuses",
      body: setCampusLocationForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Campus Location updated successfully");
          setSchools((current) => response.schools);
          navigate(`/admin/campus/${schoolId}/${campusId}`)
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  return (
    <section className="">
      <div className="container pb-3 ">
        <span className="text-lg rounded-full p-1 text-xs bg-gray-200 px-3 font-semibold">
          /Set Campus Location
        </span>
      </div>
      <div className="mt-5">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-10 rounded-2xl md:w-lg text-center"
            
          >
            <p className=" text-2xl font-semibold mt-5">
              Set Campus Location
            </p>
            <p className="mt-10 font-semibold">Obtained Location</p>
            <p className="mt-5">
              Longitude:{" "}
              <span className="px-2 p-1 bg-blue-50 rounded-lg">
                {setCampusLocationForm.longitude}
              </span>{" "}
            </p>
            <p>
              Latitude:{" "}
              <span className="px-2 p-1 bg-blue-50 rounded-lg">
                {setCampusLocationForm.latitude}
              </span>
            </p>

            <div className="mt-4 p-3">
              <form
                method="post"
                id="application-form"
                encType="multipart/form-data"
                className="register"
                onSubmit={submitsetCampusLocationForm}
              >
                <p className=" mt-10 text-center">
                  <Button
                    disabled={submitBtnDisabled}
                    className=""
                    name="register"
                    value="Register"
                    text={"Submit"}
                  />
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SetCampusLocation;
