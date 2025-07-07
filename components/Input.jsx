import { EyeIcon, EyeSlashIcon } from "@heroicons/react/20/solid";
import { TextField } from "@mui/material";
import { useEffect, useState } from "react";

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
  const [defaultValue, setDefaultValue] = useState(value || '')

  useEffect(()=>{
    setDefaultValue(()=>value)
  },[value])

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
          
          <TextField
            onChange={(e) =>
              onChange(type != "file" ? e.target.value : e.target.files[0])
            }
            name={name}
            required={required}
            id={id}
            value={defaultValue}
            disabled={disabled}
            defaultValue={defaultValue}
            type={currentType || "text"}
            // placeholder={placeholder}
            label={label}
            variant="outlined"
            fullWidth
          />
       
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
