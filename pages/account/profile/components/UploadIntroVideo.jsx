import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import InputFileUpload from "../../../../components/InputFileUpload";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { useUserContext } from "../../../../contexts/UserContext";
import { ENDPOINT } from "../../../../utils/env";
import { submitRequest } from "../../../../utils/submitRequest";

function UploadIntroVideo({ professionalProfile, setProfessionalProfile }) {
  const { user, setUser } = useUserContext();
  const { setModalStatus } = useModalContext();
  const { isLoading, setIsLoading } = useLoadingContext();

  const [uploadIntroVideoForm, setUploadIntroVideoForm] = useState({
    intro_video: "",
  });

  const submitUploadIntroVideoForm = (e) => {
    e.preventDefault();
    setIsLoading(true);
    submitRequest({
      url: "/account/professional",
      data: uploadIntroVideoForm,
      method:"PUT",
      asJson:false,
      setIsLoading,
      onSuccess:(response) => {
        if (response.status === "success") {
          toast.success("Video uploaded successfully");
          setProfessionalProfile(() => response.profile);
          setModalStatus({ isOpen: false });
        } else {
          toast.error(response.error || "Upload failed");
        }
      },
      onError:(response) => {
        toast.error(response.error);
        setIsLoading(false);
      }
    })
  };

  // 🎥 Determine which video to show
  const selectedVideo = uploadIntroVideoForm.intro_video;
  const backendVideo = professionalProfile?.intro_video
    ? `${ENDPOINT}${professionalProfile.intro_video}`
    : null;

  const videoPreviewURL = selectedVideo
    ? URL.createObjectURL(selectedVideo)
    : backendVideo;

  return (
    <section>
      <p className="text-center text-2xl font-semibold mt-5">
        Upload Self Introduction Video
      </p>

      <p className="mt-1 text-center text-sm">
        Add your Self Introduction Video so employers can hear directly from you.
      </p>

      {/* 🎥 Video Preview */}
      {videoPreviewURL && (
        <div className="flex justify-center mt-10">
          <video
            key={videoPreviewURL} // ensure re-render when file changes
            controls
            className="h-[250px] w-auto rounded-md border"
            src={videoPreviewURL}
          />
        </div>
      )}

      {/* 📤 Upload Form */}
      <div className="mt-6 p-3">
        <form
          method="post"
          encType="multipart/form-data"
          className="text-center"
          onSubmit={submitUploadIntroVideoForm}
        >
          <InputFileUpload
            placeholder="Select Video"
            accept=".mp4, .mov, .avi, .mkv"
            onChange={(file) =>
              setUploadIntroVideoForm((prev) => ({
                ...prev,
                intro_video: file,
              }))
            }
          />

          <div className="mt-10 text-center">
            <Button
              disabled={isLoading || !uploadIntroVideoForm.intro_video}
              value="Upload"
              text={isLoading ? "Uploading..." : "Upload"}
            />
          </div>
        </form>
      </div>
    </section>
  );
}

export default UploadIntroVideo;
