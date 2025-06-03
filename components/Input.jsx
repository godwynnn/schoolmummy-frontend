import { EyeIcon, EyeSlashIcon } from "@heroicons/react/20/solid";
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
  return (
    <>
      <label htmlFor={id} className="block text-sm/6 font-medium text-gray-900">
        {label}
      </label>
      <div className="relative">
        {type == "textarea" ? (
          <textarea
            value={value}
            maxLength={max_char}
            disabled={disabled}
            placeholder={placeholder}

            onChange={(e) =>
              onChange(type != "file" ? e.target.value : e.target.files[0])
            }
            id={id}
            name={name}
            type={currentType || "text"}
            required={required}
            autoComplete={autoComplete}
            className={`${className} ${
              disabled ? "bg-gray-200" : "bg-white"
            } block w-full rounded-md h-50 md:px-3 px-2 py-1.5 text-base text-gray-900 
                      border-1 -border-offset-1 border-solid
                      border-gray-300 placeholder:text-gray-400 focus:border-1 
                      focus:-border-offset-2 focus:border-indigo-400 sm:text-sm/6`}
          />
        ) : (
          <input
            value={value}
            max={max_value}
            maxLength={max_char}
            disabled={disabled}
            placeholder={placeholder}
            onChange={(e) =>
              onChange(type != "file" ? e.target.value : e.target.files[0])
            }
            id={id}
            name={name}
            type={currentType || "text"}
            required={required}
            autoComplete={autoComplete}
            className={`${className} ${
              disabled ? "bg-gray-200" : "bg-white"
            } block w-full rounded-md  md:px-3 px-2 py-1.5 text-base text-gray-900 
                      border-1 -border-offset-1 border-solid
                      border-gray-300 placeholder:text-gray-400 focus:border-1
                      focus:-border-offset-2 focus:border-indigo-400 sm:text-sm/6`}
          />
        )}
        {originalType == "password" ? (
          currentType == "password" ? (
            <EyeIcon
              width={17}
              className="absolute top-2.5 right-3"
              onClick={() => {
                setCurrentType(() => "text");
              }}
            />
          ) : (
            <EyeSlashIcon
              width={17}
              className="absolute top-2.5 right-3"
              onClick={() => {
                setCurrentType(() => "password");
              }}
            />
          )
        ) : (
          ""
        )}
      </div>
    </>
  );
}

export default Input;
