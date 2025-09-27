import ClearIcon from "@mui/icons-material/Clear";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import * as React from "react";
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
  const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB in bytes
  const [file, setFile] = React.useState(null);
  const [preview, setPreview] = React.useState(null);

  const handleChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > MAX_FILE_SIZE) {
        toastMessage(
          "error",
          "File size exceeds 50MB. Please choose a smaller file."
        );
        event.target.value = null;
        return;
      }

      setFile(selectedFile);

      // Generate preview if image
      if (selectedFile.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(selectedFile);
      } else {
        setPreview(null);
      }

      onChange(selectedFile);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    onChange(null);
  };

  return (
    <Box>
      {file && (
        <div className="mt-2">
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={2}
            p={1}
            border="1px solid #ccc"
            borderRadius="8px"
            >
            {/* Preview section */}
            {preview ? (
              <Box display="flex" alignItems="center" gap={1}>
                <img
                  src={preview}
                  alt="Preview"
                  style={{
                    width: 60,
                    height: 60,
                    objectFit: "cover",
                    borderRadius: "4px",
                  }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    maxWidth: "200px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {file.name}
                </Typography>
              </Box>
            ) : (
              <Typography
                variant="body2"
                sx={{
                  maxWidth: "250px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {file.name}
              </Typography>
            )}
            <IconButton size="small" color="error" onClick={handleClear}>
              <ClearIcon />
            </IconButton>
          </Box>
        </div>
      )}{" "}
      {/* Upload button */}
      <Button
      fullWidth
        component="label"
        role={undefined}
        variant="outlined"
        tabIndex={-1}
        startIcon={<CloudUploadIcon />}
      >
        <span className="capitalize">{placeholder}</span>
        <VisuallyHiddenInput
          type="file"
          accept={accept}
          onChange={handleChange}
        />
      </Button>{" "}
    </Box>
  );
}
