import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSectionsContext } from "../../contexts/admin/SectionsContext";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import InfoCard from "../../components/InfoCard";

function SetCampusLocation() {
  const { setModalStatus } = useModalContext();
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const { setSchoolProfiles } = useSchoolProfilesContext();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check user agent for mobile devices
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    if (/android/i.test(userAgent) || /iPhone|iPad|iPod/i.test(userAgent)) {
      setIsMobile(true);
    }
  }, []);

  const [setCampusLocationForm, setSetCampusLocationForm] = useState({
    longitude: "",
    latitude: "",
    school_id: schoolId,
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

  useEffect(() => {
    if(isMobile ){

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
              <strong>grant location permission</strong> on this application. This
              enhances accountability and prevents misuse. For best accuracy,{" "}
              <strong>
                this action must be performed using a mobile phone (Android or
                iOS)
              </strong>
              , not a laptop.
            </p>
            <div className="mt-5 text-center">
              <Button
                text={"Grant Permission"}
                onClick={() => {
                  setModalStatus(() => ({ isOpen: false }));
                  getPosition();
                }}
              />
            </div>
          </div>
        ),
        status: "danger",
      }));
    }
  }, [isMobile]);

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
      url: "/academy/campuses",
      body: setCampusLocationForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Campus Location updated successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/campus/${schoolId}/${campusId}`);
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
    <section className="md:p-3 p-2">
      {/* <div className="">
        <span className="text-2xl font-semibold">
          Set Campus Location
        </span>
      </div> */}
      <div className="mt-10">
        <div className="flex items-center flex-col">
          <div className="border-gray-300 border p-10 rounded-2xl md:w-lg text-center">
            <p className=" text-2xl font-semibold mt-5">Set Campus Location</p>

            {isMobile ? (
              <>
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
              </>
            ) : (
             <InfoCard status={'info'} message={"Location setting is only available on mobile devices."} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SetCampusLocation;
