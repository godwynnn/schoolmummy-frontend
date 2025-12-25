import { useEffect, useRef, useState } from "react";
import { useGeolocated } from "react-geolocated";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import InfoCard from "../../components/InfoCard";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolsContext } from "../../contexts/business/schools/schoolsContext";
import { GEOAPIFY_KEY } from "../../utils/env";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";

function SetSchoolLocation() {
  const { setModalStatus } = useModalContext();
  const params = useParams();
  const schoolId = params.sid;
  const { setSchools } = useSchoolsContext();
  const [isMobile, setIsMobile] = useState(false);
  document.title = `Update School Location - SchoolMummy`;

  useEffect(() => {
    const userAgent = navigator.userAgent;
    if (/android/i.test(userAgent) || /iPhone|iPad|iPod/i.test(userAgent)) {
      setIsMobile(true);
    }
  }, []);

  const [setSchoolLocationForm, setSetSchoolLocationForm] = useState({
    longitude: "",
    latitude: "",
    address: "",
    school_id: schoolId,
  });

  const { coords, getPosition } = useGeolocated({
    positionOptions: { enableHighAccuracy: true },
    watchPosition: true,
    userDecisionTimeout: 5000,
    suppressLocationOnMount: true,
  });

  const hasFetchedAddress = useRef(false); // prevent multiple Geoapify calls

  // Prompt mobile users to grant location permission
  useEffect(() => {
    if (!isMobile) {
      setModalStatus(() => ({
        onAccept: getPosition,
        isOpen: true,
        title:
          "Important Notice: Location Permission Requirement for Clock In/Out",
        content: (
          <div>
            <p>
              To ensure accurate and secure location-based{" "}
              <strong>clock in and clock out</strong> for students and staff,
              please <strong>grant location permission</strong>.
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

  // Update longitude/latitude
  useEffect(() => {
    if (coords?.longitude && coords?.latitude) {
      setSetSchoolLocationForm((current) => ({
        ...current,
        longitude: coords.longitude,
        latitude: coords.latitude,
      }));

      // Fetch address only once
      if (!hasFetchedAddress.current) {
        hasFetchedAddress.current = true;
        fetchGeoapifyAddress(coords.latitude, coords.longitude);
      }
    }
  }, [coords]);

  // Fetch address using Geoapify
  const fetchGeoapifyAddress = async (lat, lon) => {
    try {
      const url = `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&apiKey=${GEOAPIFY_KEY}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data?.features?.[0]?.properties) {
        const { formatted } = data.features[0].properties;
        setSetSchoolLocationForm((current) => ({
          ...current,
          address: formatted,
        }));
      }
    } catch (error) {
      toastMessage("error", "Failed to fetch address. Please try again.");
    }
  };

  const navigate = useNavigate();
  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  // Disable button if any field empty
  useEffect(() => {
    const emptyFields = Object.values(setSchoolLocationForm).some(
      (value) => !value
    );
    setSubmitBtnStatus(emptyFields);
  }, [setSchoolLocationForm]);

  const submitsetSchoolLocationForm = (e) => {
    e.preventDefault();
    setIsLoading(true);

    submitRequest({
      url: "/academy/schools",
      method: "PUT",
      data: setSchoolLocationForm,
      onSuccess: (response) => {
        setIsLoading(false);
        toastMessage("success", "School Location updated successfully");
        setSchools(() => response.profiles);
        navigate(`/business/schools/${schoolId}`);
      },
      onError: (error) => {
        setIsLoading(false);
        toastMessage("error", error);
      },
    });
  };

  return (
    <section className="md:p-3 p-2">
      <div className="mt-10">
        <div className="flex items-center flex-col">
          <div className="border-gray-300 border p-10 rounded-2xl md:w-lg text-center">
            <p className="text-2xl font-semibold mt-5">Set School Location</p>

            {!isMobile ? (
              <>
                {/* <p className="mt-10 font-semibold">Obtained Location</p>
                <p className="mt-5">
                  Longitude:{" "}
                  <span className="px-2 p-1 bg-blue-50 rounded-lg">
                    {setSchoolLocationForm.longitude}
                  </span>
                </p>
                <p>
                  Latitude:{" "}
                  <span className="px-2 p-1 bg-blue-50 rounded-lg">
                    {setSchoolLocationForm.latitude}
                  </span>
                </p> */}
                {setSchoolLocationForm.address && (
                  <p className="text-sm text-gray-700 mt-10">
                    Address:{" "}
                    <span className="px-2 p-1 bg-green-50 rounded-lg">
                      {setSchoolLocationForm.address}
                    </span>
                  </p>
                )}

                <div className="mt-4 p-3">
                  <form onSubmit={submitsetSchoolLocationForm}>
                    <p className="mt-10 text-center">
                      <Button
                        disabled={submitBtnDisabled}
                        text={"Submit"}
                        name="register"
                        value="Register"
                      />
                    </p>
                  </form>
                </div>
              </>
            ) : (
              <InfoCard
                status={"info"}
                message={"Location setting is only available on mobile devices."}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SetSchoolLocation;
