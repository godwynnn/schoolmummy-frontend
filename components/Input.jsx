import { EyeIcon, EyeSlashIcon } from "@heroicons/react/20/solid";
import { TextField } from "@mui/material";
import { useState } from "react";

function Input({
  label,
  value,
  placeholder,
  disabled,
  onChange,
  id,
  name,
  type,
  required,
  autoComplete,
  className,
  max_char,
  max_value,
}) {
  const [originalType, setOriginalType] = useState(type || "");
  const [currentType, setCurrentType] = useState(type || "");
  const [text, setText] = useState("");

  const handleChange = (event) => {
    const inputText = event.target.value;

    // Allow typing only up to max_char
    if (inputText.length <= max_char) {
      setText(inputText);
    } else {
      // If user tries to paste a large chunk of text, trim to max_char
      setText(inputText.substring(0, max_char));
    }
  };

  const charCount = text.length;
  const charsRemaining = Math.max(max_char - charCount, 0);
  const isLimitReached = charCount >= max_char;

  return (
    <>
      {/* <label htmlFor={id} className="block font-medium text-gray-900">
        {label}
      </label> */}
      <div className="relative">
        {type == "textarea" ? (
          <TextField
          fullWidth
            multiline
            maxRows={10}
            label={label}
            defaultValue={value}
            maxLength={max_char}
            disabled={disabled}
            // placeholder={placeholder}
            onChange={(e) => {
              onChange(type != "file" ? e.target.value : e.target.files[0]);
              if (type != "file") {
                handleChange(e);
              }
            }}
            id={id}
            name={name}
            required={required}
            autoComplete={autoComplete}
            rows={5}
            
          />
        ) : (
          // <textarea
          //   value={value}
          //   maxLength={max_char}
          //   style={{ resize: "none" }}
          //   disabled={disabled}
          //   placeholder={placeholder}
          //   onChange={(e) => {
          //     onChange(type != "file" ? e.target.value : e.target.files[0]);
          //     if (type != "file") {
          //       handleChange(e);
          //     }
          //   }}
          //   id={id}
          //   name={name}
          //   required={required}
          //   autoComplete={autoComplete}
          //   className={`${className} ${
          //     disabled ? "bg-gray-200" : "bg-white"
          //   } block w-full rounded-xl h-50 md:px-3 px-2 py-1.5 text-base text-gray-900
          //             border-1 -border-offset-1 border-solid
          //             border-gray-300 placeholder:text-gray-400 focus:border-1
          //             focus:-border-offset-2 focus:border-indigo-400 sm:text-sm/6`}
          // />
          <TextField
            onChange={(e) =>
              onChange(type != "file" ? e.target.value : e.target.files[0])
            }
            name={name}
            id={id}
            disabled={disabled}
            defaultValue={value}
            type={currentType || "text"}
            // placeholder={placeholder}
            label={label}
            variant="outlined"
            fullWidth
          />
          // <input
          //   value={value}
          //   max={max_value}
          //   maxLength={max_char}
          //   disabled={disabled}
          //   placeholder={placeholder}
          //   onChange={(e) =>
          //     onChange(type != "file" ? e.target.value : e.target.files[0])
          //   }
          //   id={id}
          //   name={name}
          //   type={currentType || "text"}
          //   required={required}
          //   autoComplete={autoComplete}
          //   className={`${className} ${
          //     disabled ? "bg-gray-200" : "bg-white"
          //   } block w-full rounded-md  md:px-3 px-2 py-1.5 text-base text-gray-900
          //             border-1 -border-offset-1 border-solid
          //             border-gray-300 placeholder:text-gray-400 focus:border-1
          //             focus:-border-offset-2 focus:border-indigo-400 sm:text-sm/6`}
          // />
        )}
        {originalType == "password" ? (
          currentType == "password" ? (
            <EyeIcon
              width={17}
              className="absolute top-5 right-3"
              onClick={() => {
                setCurrentType(() => "text");
              }}
            />
          ) : (
            <EyeSlashIcon
              width={17}
              className="absolute top-5 right-3"
              onClick={() => {
                setCurrentType(() => "password");
              }}
            />
          )
        ) : (
          ""
        )}
        {max_char && text.length > 450 && (
          <>
            <div className="mt-2 absolute bottom-1 right-3">
              <p
                className={`text-[10px] text-right text-white ${
                  isLimitReached ? "bg-red-500" : "bg-teal-500"
                } px-1 py-1 rounded-full leading-none`}
              >
                {charCount}/ {max_char}
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Input;
