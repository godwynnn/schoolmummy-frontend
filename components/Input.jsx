import Clear from "@mui/icons-material/Clear";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import { Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { submitRequest } from "../utils/submitRequest";

export default function Input({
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
  aiAssist = false,
}) {
  const [originalType] = useState(type || "");
  const [currentType, setCurrentType] = useState(type || "");
  const [text, setText] = useState("");
  const [defaultValue, setDefaultValue] = useState(value || "");
  const [filePreview, setFilePreview] = useState(null);
  const [touched, setTouched] = useState(false);

  // AI Assistance States
  const [showAIBox, setShowAIBox] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [aiResponse, setAIResponse] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  const aiBoxRef = useRef(null);

  /* ---------- Sync value ---------- */
  useEffect(() => setDefaultValue(value), [value]);

  /* ---------- Cleanup preview ---------- */
  useEffect(() => {
    return () => {
      if (filePreview?.url) URL.revokeObjectURL(filePreview.url);
    };
  }, [filePreview]);

  /* ---------- Character Limit ---------- */
  const handleChange = (event) => {
    const inputValue = event.target.value;
    if (max_char) setText(inputValue.slice(0, max_char));
  };
  const charCount = text.length;
  const isLimitReached = max_char && charCount >= max_char;

  /* ---------- Label Shrink ---------- */
  const shrinkTypes = ["date", "time", "file", "datetime-local"];
  const InputLabelProps = shrinkTypes.includes(type)
    ? { shrink: true }
    : undefined;

  /* ---------- File Handling ---------- */
  const handleFileChange = (file) => {
    if (filePreview?.url) URL.revokeObjectURL(filePreview.url);
    if (!file) return onChange(null) && setFilePreview(null);

    if (file.type.startsWith("image/")) {
      setFilePreview({
        type: "image",
        url: URL.createObjectURL(file),
        name: file.name,
      });
    } else {
      setFilePreview({ type: "file", name: file.name });
    }
    onChange(file);
  };

  const clearFile = () => {
    if (filePreview?.url) URL.revokeObjectURL(filePreview.url);
    setFilePreview(null);
    onChange(null);
  };

  /* ---------- Validation ---------- */
  const showError = required && touched && !value;

  /* ---------- Fake AI Function ---------- */
  const submitAIPrompt = () => {
    submitRequest({
      url: "/ai/assist",
      method: "POST",
      // data: {'prompt':`This is a ${name} field ${prompt}`},
      data: {'prompt':`${prompt}`},
      setIsLoading: setLoadingAI,
      onSuccess: (res) => {
        if (res.status !== "success") {
          toast.error(res.error || "Something went wrong");
          return;
        }
        setAIResponse(res.data.text);
      },

      onError: (err) => {
        toast.error(err?.error || "An error occurred");
      },
    });
  };

  /* ---------- Close AI box on click outside ---------- */
  useEffect(() => {
    if (!showAIBox) return;

    function handleClickOutside(event) {
      if (aiBoxRef.current && !aiBoxRef.current.contains(event.target)) {
        setShowAIBox(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showAIBox]);

  /* ---------- Render ---------- */
  return (
    <div className="relative space-y-2">
      <div className="relative group">
        {/* NORMAL INPUT */}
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
                    <IconButton size="small" color="error" onClick={clearFile}>
                      <Clear fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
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
              endAdornment: (
                <div className="flex items-center gap-1">
                  {originalType === "password" && (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() =>
                          setCurrentType(
                            currentType === "password" ? "text" : "password"
                          )
                        }
                      >
                        {currentType === "password" ? (
                          <Visibility fontSize="small" />
                        ) : (
                          <VisibilityOff fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  )}
                </div>
              ),
            }}
          />
        )}

        {/* AI BOX */}
        {aiAssist && showAIBox && (
          <div
            ref={aiBoxRef}
            className="absolute left-0 right-0 -top-5 z-[9999] h-60 overflow-y-auto p-4"
          >
            <div className="p-3 border border-gray-300 bg-white rounded-xl shadow-xl group relative">
              {/* Close Button */}
              <button
                onClick={() => setShowAIBox(false)}
                className="absolute cursor-pointer -top-2 h-5 w-5 rounded-full z-1 bg-black items-center justify-center right-0 text-gray-200 hidden group-hover:flex hover:text-gray-300"
              >
                <X size={12} />
              </button>

              {/* Prompt Input */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Ask AI to generate this field…"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  disabled={loadingAI || !prompt.trim()}
                  onClick={submitAIPrompt}
                  className="px-3 py-2 bg-indigo-600 text-white rounded-lg text-xs disabled:opacity-40"
                >
                  {loadingAI ? (
                    <CircularProgress size={15} color="inherit" />
                  ) : (
                    "Go"
                  )}
                </button>
              </div>

              {/* Response */}
              {aiResponse && (
                <div className="mt-3 p-3 rounded-lg border border-gray-200 bg-gray-50">
                  <p className="text-xs text-gray-800 whitespace-pre-wrap">
                    {aiResponse}
                  </p>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => {
                        onChange(aiResponse);
                        setShowAIBox(false);
                        setPrompt("");
                        setAIResponse("");
                      }}
                      className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg cursor-pointer"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => setAIResponse("")}
                      className="px-3 py-1 border border-green-600 text-green-600 cursor-pointer rounded-lg text-xs"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* AI TRIGGER */}
        {aiAssist && !showAIBox && (
          <button
            type="button"
            className=" animate-pulse cursor-pointer h-6 w-6 flex items-center justify-center bg-indigo-400 hover:bg-indigo-600 absolute right-1 top-1 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
            onClick={() => setShowAIBox(true)}
          >
            <Sparkles size={12} className=" text-white" />
          </button>
        )}
      </div>

      {/* Character Counter */}
      {max_char && text.length > 0 && (
        <div className="absolute bottom-1 right-3">
          <p
            className={`text-[7px] text-right text-white ${
              isLimitReached ? "bg-red-500" : "bg-teal-500"
            } px-1 rounded-full`}
          >
            {charCount}/{max_char}
          </p>
        </div>
      )}
    </div>
  );
}
