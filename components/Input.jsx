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
  aiAssist = true,
}) {
  /* ---------------- Derived Flags ---------------- */
  const isTextInput = type === "textarea";

  /* ---------------- State ---------------- */
  const [currentType, setCurrentType] = useState(type || "text");
  const [touched, setTouched] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Character & text
  const [text, setText] = useState(value || "");

  // File
  const [filePreview, setFilePreview] = useState(null);

  // AI
  const [showAIBox, setShowAIBox] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [aiResponse, setAIResponse] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  const aiBoxRef = useRef(null);

  /* ---------------- Sync value ---------------- */
  useEffect(() => setText(value || ""), [value]);

  /* ---------------- Cleanup file preview ---------------- */
  useEffect(() => {
    return () => {
      if (filePreview?.url) URL.revokeObjectURL(filePreview.url);
    };
  }, [filePreview]);

  /* ---------------- Validation ---------------- */
  const showError = required && touched && !value;

  /* ---------------- Character Limit ---------------- */
  const handleTextChange = (e) => {
    console.log(e.target.value)
    const val = e.target.value;
    if (max_char) {
      setText(val.slice(0, max_char));
      onChange(val.slice(0, max_char));
    } else {
      onChange(val);
    }
  };

  /* ---------------- File Handling ---------------- */
  const handleFileChange = (file) => {
    if (!file) {
      setFilePreview(null);
      onChange(null);
      return;
    }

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

  /* ---------------- AI ---------------- */
  const submitAIPrompt = () => {
    submitRequest({
      url: "/ai/assist",
      method: "POST",
      data: { prompt },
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

  /* ---------------- Close AI on outside click ---------------- */
  useEffect(() => {
    if (!showAIBox) return;

    const handler = (e) => {
      if (aiBoxRef.current && !aiBoxRef.current.contains(e.target)) {
        setShowAIBox(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showAIBox]);

  /* ---------------- Input Label Shrink ---------------- */
  const shrinkTypes = ["date", "time", "file", "datetime-local"];
  const InputLabelProps = shrinkTypes.includes(type)
    ? { shrink: true }
    : undefined;

  /* ---------------- Render ---------------- */
  return (
    <div className="relative space-y-2">
      <div className="relative group">
        {/* ---------------- Textarea ---------------- */}
        {type === "textarea" && (
          <TextField
            fullWidth
            multiline
            maxRows={10}
            label={label}
            value={value || ""}
            disabled={disabled}
            onChange={handleTextChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => {
              setIsFocused(false);
              setTouched(true);
            }}
            error={showError}
            helperText={showError ? `${label} is required` : ""}
          />
        )}

        {/* ---------------- File ---------------- */}
        {type === "file" && (
          <>
            <TextField
              type="file"
              fullWidth
              label={label}
              inputProps={{ accept }}
              disabled={disabled}
              onChange={(e) => handleFileChange(e.target.files[0])}
              onBlur={() => setTouched(true)}
              error={showError}
              helperText={showError ? `${label} is required` : ""}
              InputProps={{
                endAdornment: filePreview && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={clearFile}>
                      <Clear fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {filePreview && (
              <div className="mt-2">
                {filePreview.type === "image" ? (
                  <img
                    src={filePreview.url}
                    alt="preview"
                    className="h-24 w-24 rounded border object-cover"
                  />
                ) : (
                  <p className="text-sm">{filePreview.name}</p>
                )}
              </div>
            )}
          </>
        )}

        {/* ---------------- Other Inputs (text, number, date, password, etc.) ---------------- */}
        {type !== "textarea" && type !== "file" && (
          <TextField
            fullWidth
            size="small"
            label={label}
            value={value || ""}
            disabled={disabled}
            type={currentType || type || "text"}
            placeholder={placeholder}
            onChange={handleTextChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => {
              setIsFocused(false);
              setTouched(true);
            }}
            error={showError}
            helperText={showError ? `${label} is required` : ""}
            InputLabelProps={InputLabelProps}
            InputProps={{
              endAdornment:
                type === "password" ? (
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
                ) : null,
            }}
          />
        )}

        {/* ---------------- AI Button (hover OR focus) ---------------- */}
        {aiAssist && isTextInput && !showAIBox && (
          <button
            type="button"
            onClick={() => setShowAIBox(true)}
            className={`
              absolute right-1 top-1 h-6 w-6 rounded-full cursor-pointer
              flex items-center justify-center
              bg-indigo-500 hover:bg-indigo-600
              transition-opacity
              ${isFocused ? "opacity-100" : "opacity-0 group-hover:animate-pulse"}
            `}
          >
            <Sparkles size={12} className="text-white" />
          </button>
        )}

        {/* AI BOX */}
        {aiAssist && showAIBox && (
          <div
            ref={aiBoxRef}
            className="absolute left-0 right-0 -top-5 z-[9999] max-h-60 overflow-y-auto flex justify-center"
          >
            <div className="border border-gray-300 rounded-xl group relative h-full overflow-y-auto max-h-60 p-6 pt-10  w-[95%] bg-white">
              {/* Close Button */}
              <button
                onClick={() => setShowAIBox(false)}
                className="absolute cursor-pointer top-2  right-3 h-5 w-5 rounded-full z-1 bg-black items-center justify-center text-gray-200 hidden group-hover:flex hover:text-gray-300"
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
                  className="px-3 py-2 bg-indigo-600 text-white cursor-pointer rounded-lg text-xs disabled:opacity-40"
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
                        onChange(aiResponse.slice(0,max_char));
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
      </div>

      {/* ---------------- Character Counter ---------------- */}
      {max_char && text.length > 0 && (
        <div
          className={`absolute bottom-1 right-3 text-[7px] px-1 rounded ${
            text.length > max_char ? "bg-red-500" : "bg-teal-600"
          } text-white`}
        >
          {text.length}/{max_char}
        </div>
      )}
    </div>
  );
}
