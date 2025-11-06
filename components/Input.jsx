import Clear from "@mui/icons-material/Clear";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import { useEffect, useState } from "react";

function Input({
  label,
  value,
  disabled,
  onChange,
  id,
  placeholder,
  name,
  type,
  required,
  autoComplete,
  max_char,
  accept,
}) {
  const [originalType] = useState(type || "");
  const [currentType, setCurrentType] = useState(type || "");
  const [text, setText] = useState("");
  const [defaultValue, setDefaultValue] = useState(value || "");
  const [filePreview, setFilePreview] = useState(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    setDefaultValue(() => value);
  }, [value]);

  // Cleanup preview URL on unmount
  useEffect(() => {
    return () => {
      if (filePreview?.url) {
        URL.revokeObjectURL(filePreview.url);
      }
    };
  }, [filePreview]);

  const handleChange = (event) => {
    const inputValue = event.target.value;
    if (max_char) {
      if (inputValue.length <= max_char) {
        setText(inputValue);
      } else {
        setText(inputValue.substring(0, max_char));
      }
    }
  };

  const charCount = text.length;
  const isLimitReached = max_char && charCount >= max_char;

  const shrinkTypes = ["date", "time", "file", "datetime-local"];
  const InputLabelProps =
    shrinkTypes.includes(type) ? { shrink: true } : undefined;

  const handleFileChange = (file) => {
    if (filePreview?.url) {
      URL.revokeObjectURL(filePreview.url);
    }

    if (!file) {
      setFilePreview(null);
      onChange(null);
      return;
    }

    if (file.type.startsWith("image/")) {
      const previewUrl = URL.createObjectURL(file);
      setFilePreview({ type: "image", url: previewUrl, name: file.name });
    } else {
      setFilePreview({ type: "file", name: file.name });
    }

    onChange(file);
  };

  const clearFile = () => {
    if (filePreview?.url) {
      URL.revokeObjectURL(filePreview.url);
    }
    setFilePreview(null);
    onChange(null);
  };

  // Validation: show error only if required + touched + empty
  const showError = required && touched && !value;

  return (
    <div className="relative space-y-2">
      {type === "textarea" ? (
        <TextField
          fullWidth
          multiline
          maxRows={10}
          label={label}
          value={value || ""}
          disabled={disabled}
          onChange={(e) => {
            onChange(e.target.value);
            handleChange(e);
          }}
          onBlur={() => setTouched(true)}
          id={id}
          name={name}
          required={required}
          autoComplete={autoComplete}
          // rows={5}
          error={showError}
          helperText={showError ? `${label} is required` : ""}
          InputLabelProps={InputLabelProps}
        />
      ) : type === "file" ? (
        <>
          <TextField
            type="file"
            label={label}
            fullWidth
            disabled={disabled}
            inputProps={{ accept }}
            onBlur={() => setTouched(true)}
            onChange={(e) => handleFileChange(e.target.files[0])}
            error={showError}
            helperText={showError ? `${label} is required` : ""}
            InputLabelProps={InputLabelProps}
            InputProps={{
              endAdornment: filePreview && (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    color="error"
                    onClick={clearFile}
                    className="cursor-pointer"
                  >
                    <Clear fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* File preview */}
          {filePreview && (
            <div className="mt-2 flex items-center gap-2">
              {filePreview.type === "image" ? (
                <img
                  src={filePreview.url}
                  alt="preview"
                  className="h-24 w-24 object-cover rounded-lg border border-gray-300"
                />
              ) : (
                <p className="text-sm text-gray-700">{filePreview.name}</p>
              )}
            </div>
          )}
        </>
      ) : (
        <TextField
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setTouched(true)}
          name={name}
          required={required}
          id={id}
          value={value || ""}
          disabled={disabled}
          type={currentType || "text"}
          label={label}
          placeholder={placeholder}
          variant="outlined"
          size="small"
          fullWidth
          error={showError}
          helperText={showError ? `${label} is required` : ""}
          InputLabelProps={InputLabelProps}
          InputProps={{
            endAdornment:
              originalType === "password" && (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() =>
                      setCurrentType(
                        currentType === "password" ? "text" : "password"
                      )
                    }
                    className="cursor-pointer"
                  >
                    {currentType === "password" ? (
                      <Visibility fontSize="small" />
                    ) : (
                      <VisibilityOff fontSize="small" />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
          }}
          sx={{
            ...(type === "date" || type === "datetime-local"
              ? {
                  "& input": {
                    minWidth: "8ch", // ensures consistent width
                  },
                }
              : {}),
          }}
        />
      )}

      {/* Character count */}
      {max_char && text.length > 0 && (
        <div className="absolute bottom-1 right-3">
          <p
            className={`text-[10px] text-right text-white ${
              isLimitReached ? "bg-red-500" : "bg-teal-500"
            } px-1 py-1 rounded-full leading-none`}
          >
            {charCount}/{max_char}
          </p>
        </div>
      )}
    </div>
  );
}

export default Input;
