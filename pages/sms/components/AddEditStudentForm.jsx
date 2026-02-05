import { Camera, Check, RefreshCcw, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import InputFileUpload from "../../../components/InputFileUpload";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { ENDPOINT } from "../../../utils/env";

export function AddEditStudentForm({
  onSubmit,
  setForm,
  form,
  school,
  student,
}) {
  /* ---------------------------------------------
   * State
   * --------------------------------------------- */
  const [btnDisabled, setBtnDisabled] = useState(true);
  const { isLoading } = useLoadingContext();

  const [cameraOpen, setCameraOpen] = useState(false);
  const [stream, setStream] = useState(null);
  const [facingMode, setFacingMode] = useState("environment"); // back camera
  const [capturedBlob, setCapturedBlob] = useState(null);
  const [capturedUrl, setCapturedUrl] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(
    student ? ENDPOINT + student?.user.avatar : null,
  );

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  /* ---------------------------------------------
   * Constants
   * --------------------------------------------- */
  const genders = [
    { value: "male", title: "Male" },
    { value: "female", title: "Female" },
  ];

  const notRequiredFields = [
    "department",
    "campus",
    "campus_id",
    "guardian_full_name",
    "guardian_email",
    "guardian_phone_number",
    "relationship_with_guardian",
  ];

  /* ---------------------------------------------
   * Form validation
   * --------------------------------------------- */
  useEffect(() => {
    const hasEmpty = Object.entries(form).some(
      ([key, value]) => value === "" && !notRequiredFields.includes(key),
    );
    setBtnDisabled(hasEmpty);
  }, [form]);

  /* ---------------------------------------------
   * Camera helpers
   * --------------------------------------------- */
  const stopStream = () => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
    }
  };

  const openCamera = async (mode = facingMode) => {
    try {
      stopStream();

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: mode } },
        audio: false,
      });

      setStream(mediaStream);
      setCameraOpen(true);
    } catch (err) {
      console.error("Camera access denied", err);
    }
  };

  const closeCamera = () => {
    stopStream();
    setCapturedBlob(null);
    setCapturedUrl(null);
    setCameraOpen(false);
  };

  const switchCamera = async () => {
    const next = facingMode === "environment" ? "user" : "environment";
    setFacingMode(next);
    await openCamera(next);
  };

  /* ---------------------------------------------
   * Attach stream to video
   * --------------------------------------------- */
  useEffect(() => {
    if (cameraOpen && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraOpen, stream]);

  /* ---------------------------------------------
   * Capture logic
   * --------------------------------------------- */
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    // Passport photo resolution (recommended)
    const TARGET_WIDTH = 413;
    const TARGET_HEIGHT = 531;

    canvas.width = TARGET_WIDTH;
    canvas.height = TARGET_HEIGHT;

    const ctx = canvas.getContext("2d");

    const videoWidth = video.videoWidth;
    const videoHeight = video.videoHeight;

    const videoRatio = videoWidth / videoHeight;
    const targetRatio = TARGET_WIDTH / TARGET_HEIGHT;

    let sx, sy, sw, sh;

    if (videoRatio > targetRatio) {
      // Crop horizontally
      sh = videoHeight;
      sw = sh * targetRatio;
      sx = (videoWidth - sw) / 2;
      sy = 0;
    } else {
      // Crop vertically
      sw = videoWidth;
      sh = sw / targetRatio;
      sx = 0;
      sy = (videoHeight - sh) / 2;
    }

    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, TARGET_WIDTH, TARGET_HEIGHT);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        setCapturedBlob(blob);
        setCapturedUrl(URL.createObjectURL(blob));
      },
      "image/jpeg",
      0.9,
    );
  };

  const acceptPhoto = () => {
    if (!capturedBlob) return;

    const file = new File([capturedBlob], "profile-photo.jpg", {
      type: "image/jpeg",
    });

    setForm((c) => ({ ...c, avatar: file }));

    const url = URL.createObjectURL(capturedBlob);
    setPreviewUrl(url);

    closeCamera();
  };

  const retakePhoto = () => {
    if (capturedUrl) URL.revokeObjectURL(capturedUrl);
    setCapturedBlob(null);
    setCapturedUrl(null);
    openCamera();
  };

  /* ---------------------------------------------
   * Cleanup
   * --------------------------------------------- */
  useEffect(() => {
    return () => stopStream();
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  /* ---------------------------------------------
   * Render
   * --------------------------------------------- */
  return (
    <form
      method="post"
      encType="multipart/form-data"
      className="register"
      onSubmit={onSubmit}
    >
      <div className="mt-4">
        <Input
          label="First Name"
          value={form.first_name}
          required
          onChange={(v) => setForm((c) => ({ ...c, first_name: v }))}
        />
      </div>

      <div className="mt-4">
        <Input
          label="Last Name"
          value={form.last_name}
          required
          onChange={(v) => setForm((c) => ({ ...c, last_name: v }))}
        />
      </div>
      <div className="mt-4">
        <CustomSelect
          label="Gender"
          value={form.gender}
          options={genders}
          onChange={(v) => setForm((c) => ({ ...c, gender: v }))}
        />
      </div>
      <div className="mt-4">
        <Input
          label={"Date of birth"}
          id={"date_of_birth"}
          type={"date"}
          placeholder={"Select date of birth"}
          name={"dat_of_birth"}
          required
          value={form.date_of_birth}
          onChange={(value) => {
            setForm((current) => ({
              ...current,
              date_of_birth: value,
            }));
          }}
        ></Input>
      </div>
      <div className="mt-4 ">
        <CustomSelect
          label={"Student Class*"}
          name={"classes"}
          id={"classes"}
          options={school.classes.map((cls) => ({
            title: cls.name,
            value: cls.id,
          }))}
          value={form.school_class}
          selected={form.school_class}
          onChange={(value) =>
            setForm((current) => ({
              ...current,
              school_class: value,
            }))
          }
        ></CustomSelect>
      </div>

      {school.campuses?.length > 0 && (
        <div className="mt-4">
          <CustomSelect
            label="Campus"
            value={form.campus}
            options={school.campuses.map((c) => ({
              title: c.name,
              value: c.id,
            }))}
            onChange={(v) => setForm((c) => ({ ...c, campus: v }))}
          />
        </div>
      )}

      {/* <div className="mt-4">
        <Input
          label="Guardian's full name"
          value={form.guardian_full_name}
          onChange={(v) => setForm((c) => ({ ...c, guardian_full_name: v }))}
        />
      </div>
      <div className="mt-4">
        <Input
          label="Guardian's phone number"
          value={form.guardian_phone_number}
          onChange={(v) => setForm((c) => ({ ...c, guardian_phone_number: v }))}
        />
      </div>
      <div className="mt-4">
        <Input
          label="Guardian's email address"
          value={form.guardian_email}
          onChange={(v) => setForm((c) => ({ ...c, guardian_email: v }))}
        />
      </div>
      <div className="mt-4">
        <CustomSelect
          label="Relationship with guardian"
          value={form.relationship_with_guardian}
          options={guardianRelationships}
          onChange={(v) =>
            setForm((c) => ({ ...c, relationship_with_guardian: v }))
          }
        />
      </div> */}
      {/* ---------------------------------
       * Profile Picture
       * --------------------------------- */}
      <div className="mt-4 border border-gray-200 p-4 rounded-md">
        <p className="text-sm text-gray-600 mb-2">Profile Picture</p>

        {previewUrl && (
          <div className="mb-3 text-center">
            <img
              src={previewUrl}
              className="h-24 mx-auto rounded-md object-cover"
              alt="Preview"
            />
            <p className="text-xs text-gray-500">Selected Photo</p>
          </div>
        )}

        <div className="flex flex-col items-center justify-center md:flex-row gap-3 mb-4">
          <Button
            disabled={cameraOpen}
            variant="outline"
            type="button"
            text="Take Photo"
            Icon={Camera}
            onClick={() => openCamera()}
          />

          <InputFileUpload
            placeholder="Upload Image"
            accept=".jpg,.png"
            onChange={(file) => {
              const url = URL.createObjectURL(file);
              setPreviewUrl(url);
              setForm((c) => ({ ...c, avatar: file }));
            }}
          />
        </div>

        {cameraOpen && (
          <div className="flex items-center justify-center">
            <div className="relative w-48 aspect-[7/9] overflow-hidden rounded-md bg-black">
              {!capturedUrl ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <img
                  src={capturedUrl}
                  alt="Captured"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}

              <canvas ref={canvasRef} className="hidden" />

              <div className="absolute inset-0 flex items-end justify-center pb-6">
                <div className="relative w-full px-6 flex items-center justify-center">
                  {!capturedUrl ? (
                    <>
                      <button
                        type="button"
                        onClick={switchCamera}
                        className="absolute left-6 bottom-20 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center"
                      >
                        <RefreshCcw size={20} />
                      </button>

                      <button
                        type="button"
                        onClick={capturePhoto}
                        className="w-12 h-12 rounded-full border-2 border-white bg-white/20"
                      />
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={retakePhoto}
                        className="absolute left-6 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center"
                      >
                        <RotateCcw size={20} />
                      </button>

                      <button
                        type="button"
                        onClick={acceptPhoto}
                        className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center"
                      >
                        <Check size={24} />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={closeCamera}
                    className="absolute right-6 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-10 flex justify-center">
        <Button
          disabled={btnDisabled || isLoading}
          isLoading={isLoading}
          text="Submit"
        />
      </div>
    </form>
  );
}
