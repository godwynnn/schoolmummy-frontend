import { Camera } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import InputFileUpload from "../../../components/InputFileUpload";

export function AddEditStudentForm({
  onSubmit,
  setForm,
  form,
  school,
  campus,
  student,
}) {
  const [btnDisabled, setBtnDisabled] = useState(true);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [stream, setStream] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const genders = [
    { value: "male", title: "Male" },
    { value: "female", title: "Female" },
  ];

  const notRequiredFields = ["department", "campus", "campus_id"];
  const [capturedBlob, setCapturedBlob] = useState(null);
  const [capturedUrl, setCapturedUrl] = useState(null);
  /* ---------------------------------------------
   * Form validation
   * --------------------------------------------- */
  useEffect(() => {
    let empty = 0;
    Object.entries(form).forEach(([key, value]) => {
      if (value === "" && !notRequiredFields.includes(key)) empty++;
    });
    setBtnDisabled(Boolean(empty));
  }, [form]);

  /* ---------------------------------------------
   * Attach stream AFTER video mounts
   * --------------------------------------------- */
  useEffect(() => {
    if (cameraOpen && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraOpen, stream]);

  /* ---------------------------------------------
   * Camera controls
   * --------------------------------------------- */
  const openCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });

      setStream(mediaStream);
      setCameraOpen(true);
    } catch (err) {
      console.error("Camera access denied", err);
    }
  };

const closeCamera = () => {
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    setStream(null);
  }

  if (videoRef.current) {
    videoRef.current.srcObject = null;
  }

  // Only clear capturedUrl inside camera, not the permanent preview
  setCapturedUrl(null);
  setCameraOpen(false);
};

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    canvas.toBlob((blob) => {
      if (!blob) return;

      setCapturedBlob(blob);
      setCapturedUrl(URL.createObjectURL(blob));
    }, "image/jpeg");
  };

const acceptPhoto = () => {
  if (!capturedBlob) return;

  const file = new File([capturedBlob], "profile-photo.jpg", {
    type: "image/jpeg",
  });
  setForm((c) => ({ ...c, avatar: file }));

  // Create a new URL specifically for small preview
  const permanentPreviewUrl = URL.createObjectURL(capturedBlob);
  setPreviewUrl(permanentPreviewUrl);

  // Stop and close camera
  closeCamera();

  // Clear captured preview inside camera (temporary)
  setCapturedBlob(null);
  setCapturedUrl(null);
};


const retakePhoto = () => {
  // Release preview
  if (capturedUrl) URL.revokeObjectURL(capturedUrl);
  setCapturedBlob(null);
  setCapturedUrl(null);

  // Reopen camera stream
  openCamera();
};


  /* ---------------------------------------------
   * Render
   * --------------------------------------------- */

  useEffect(() => {
  return () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
  };
}, [stream]);


useEffect(() => {
  return () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  };
}, [previewUrl]);

  return (
    <form
      method="post"
      encType="multipart/form-data"
      className="register"
      onSubmit={onSubmit}
    >
      <div>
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

        {school.campuses?.length > 0 && (
          <div className="mt-4">
            <CustomSelect
              label="Campus"
              required
              value={form.campus}
              options={school.campuses.map((c) => ({
                title: c.name,
                value: c.id,
              }))}
              onChange={(v) => setForm((c) => ({ ...c, campus: v }))}
            />
          </div>
        )}

        {school.classes?.length > 0 && (
          <div className="mt-4">
            <CustomSelect
              label="Class"
              required
              value={form.school_class}
              options={school.classes.map((c) => ({
                title: c.name,
                value: c.id,
              }))}
              onChange={(v) => setForm((c) => ({ ...c, school_class: v }))}
            />
          </div>
        )}

        <div className="mt-4">
          <CustomSelect
            label="Gender"
            required
            value={form.gender}
            options={genders}
            onChange={(v) => setForm((c) => ({ ...c, gender: v }))}
          />
        </div>

        {school.departments?.length > 0 && (
          <div className="mt-4">
            <CustomSelect
              label="Department"
              required
              value={form.department}
              options={school.departments.map((d) => ({
                title: d.name,
                value: d.id,
              }))}
              onChange={(v) => setForm((c) => ({ ...c, department: v }))}
            />
          </div>
        )}

        {/* ---------------------------------
         * Profile Picture
         * --------------------------------- */}
  <div className="mt-4 border border-gray-200 p-4 rounded-md">
  <p className="text-sm text-gray-600 mb-2">Profile Picture</p>

  {/* Final preview if image is set */}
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

  <div className="flex flex-col md:flex-row gap-3 mb-4">
    {/* Open Camera Button */}
    <Button
      disabled={cameraOpen}
      type="button"
      text="Take Photo"
      Icon={Camera}
      onClick={openCamera}
    />

    {/* File Upload */}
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

  {/* Camera UI */}
  {cameraOpen && (
    <div className="relative w-full h-[360px] bg-black rounded-md overflow-hidden">
      {/* Live stream OR captured preview */}
      {!capturedUrl ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />
      ) : (
        <img
          src={capturedUrl}
          alt="Captured Preview"
          className="w-full h-full object-cover"
        />
      )}

      <canvas ref={canvasRef} className="hidden" />

      {/* Overlay controls */}
      <div className="absolute inset-0 flex items-end justify-center pb-6 z-10">
        <div className="relative w-full px-6 flex items-center justify-center">
          {!capturedUrl ? (
            /* Capture button */
            <button
              type="button"
              onClick={capturePhoto}
              className="w-16 h-16 rounded-full border-4 border-white bg-white/20 backdrop-blur active:scale-95 transition"
            />
          ) : (
            <>
              {/* Retake */}
              <button
                type="button"
                onClick={retakePhoto}
                className="absolute left-6 w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur"
              >
                ↺
              </button>

              {/* Accept */}
              <button
                type="button"
                onClick={() => {
                  if (!capturedBlob) return;

                  // Save to form
                  const file = new File([capturedBlob], "profile-photo.jpg", {
                    type: "image/jpeg",
                  });
                  setForm((c) => ({ ...c, avatar: file }));
                  acceptPhoto()
                  // Show in smaller preview container
                  setPreviewUrl(capturedUrl);

                  // Stop camera and close block
                  closeCamera();
                }}
                className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center text-xl active:scale-95 transition"
              >
                ✓
              </button>
            </>
          )}

          {/* Close camera without saving */}
          <button
            type="button"
            onClick={() => {
              closeCamera();
              setCapturedBlob(null);
              setCapturedUrl(null);
            }}
            className="absolute right-6 w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  )}
</div>

      </div>

      <div className="mt-10 flex justify-center">
        <Button disabled={btnDisabled} text="Submit" />
      </div>
    </form>
  );
}
