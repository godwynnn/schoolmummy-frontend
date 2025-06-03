import * as React from "react";
import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import toastMessage from "../utils/toast";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export default function InputFileUpload({ onChange, placeholder, accept }) {
   const MAX_FILE_SIZE = 50 * 1024 * 1024; // 5MB in bytes
  const handleChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > MAX_FILE_SIZE) {
        toastMessage(
          "error",
          "File size exceeds 50MB. Please choose a smaller file."
        );
        event.target.value = null; // Clear the file input
        return;
      }

      // Proceed with upload logic
      onChange(event.target.files[0]);
    }
  };
  return (
    <Button
      component="label"
      role={undefined}
      variant="outlined"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
      classes={"bg-red-500"}
    >
      <span className="capitalize">{placeholder}</span>
      <VisuallyHiddenInput
        type="file"
        accept={accept}
        onChange={(event) => handleChange(event)}
        multiple
      />
    </Button>
  );
}
