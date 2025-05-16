import React, { useEffect, useState } from "react";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import SelectedOptions from "./SelectedOptions";
import { ArrowDropDown, ChevronLeft } from "@mui/icons-material";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { ChevronUpDownIcon } from "@heroicons/react/20/solid";
import SearchInput from "./SearchInput";
function Select({
  label,
  multiple,
  options,
  setOptions,
  title,
  selected,
  value,
  placeholder,
  onChange,
  id,
  name,
  type,
  required,
  autoComplete,
  className,
  searchable,
  searchPlaceholder,
}) {
  const [allOptions, setAllOptions] = useState(options.options);
  const [selectOptions, setSelectOptions] = useState(options.options);

  const [selectedOptionsList, setSelectedOptionsList] = useState([]);

  const [selectedOption, setSelectedOption] = useState("");

  useEffect(() => {
    if (multiple) {
      let values = [];
      for (let i = 0; i < selectedOptionsList.length; i++) {
        values.push(selectedOptionsList[i]);
      }
      onChange && onChange(values.length > 0 ? values : "");
    }
    let unSelectedOptions = selectOptions;
    for (let usOpt = 0; usOpt < unSelectedOptions?.length; usOpt++) {
      for (let sOtp = 0; sOtp < selectedOptionsList.length; sOtp++) {
        unSelectedOptions = unSelectedOptions.filter(
          (option) => option.value != selectedOptionsList[sOtp].value
        );
      }
    }
    setSelectOptions(() => unSelectedOptions);
  }, []);

  useEffect(() => {
    if (multiple) {
      let unSelectedOptions = selectOptions;
      for (let usOpt = 0; usOpt < unSelectedOptions?.length; usOpt++) {
        for (let sOtp = 0; sOtp < selectedOptionsList.length; sOtp++) {
          unSelectedOptions = unSelectedOptions.filter(
            (option) => option.value != selectedOptionsList[sOtp].value
          );
        }
      }
      setSelectOptions(() => unSelectedOptions);
    }
  }, [selectedOptionsList]);

  useEffect(() => {
    let selectedOptions = [];
    setSelectedOptionsList((current) => []);
    setSelectOptions(() => allOptions);
    if (selected?.options?.length > 0) {
      for (let i = 0; i < selected.options.length; i++) {
        for (let opt = 0; opt < allOptions?.length; opt++) {
          if (allOptions[opt].value == selected.options[i].value)
            selectedOptions.push(allOptions[opt]);
        }
      }
      setSelectedOptionsList((current) =>
        Array.from(new Set([...selectedOptions]))
      );
    }
  }, [selected, allOptions]);

  useEffect(() => {
    if (multiple) {
      let values = [];
      for (let i = 0; i < selectedOptionsList.length; i++) {
        values.push(selectedOptionsList[i].value);
      }
      onChange && onChange(values.length > 0 ? values : "");
    }
  }, [selectedOptionsList]);

  useEffect(() => {
    setSelectedOptionsList(() => []);
    setSelectOptions(() => options.options);
    setAllOptions(() => options.options);
    setSelectedOption(()=>[])
  }, [options.options]);

  // useEffect(() => {
  // }, [options.options]);

  return (
    <>
      {allOptions?.length > 0 && (
        <div className="relative">
          {
            label &&
          <label className="block mb-2 text-sm font-medium text-gray-900 ">
            {label}
          </label>
          }

          <>
            <Popover className={"relative w-full"}>
              <PopoverButton className="rounded-md text-sm flex justify-items-center w-full">
                <div className="relative w-full">
                  <input
                    placeholder={
                      !multiple ? selectedOption.title || title : title
                    }
                    type="text"
                    // value={!multiple ? selectedOption.title || title : title}
                    className="cursor-pointer bg-gray-50 border border-gray-300 text-black p-2 px-3 text-sm rounded-lg focus:ring-blue-500 
                focus:border-blue-500 block w-full dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
                 dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  />
                  <ChevronDownIcon
                    width={13}
                    fontWeight={900}
                    className="absolute right-1 top-1/3 font-extrabold"
                  />
                </div>
              </PopoverButton>
              <PopoverPanel
                transition
                style={{
                  maxHeight: "200px",
                }}
                className="overflow-y-auto absolute rounded-md z-10 bg-white w-full drop-shadow-2xl flex-col mt-2 flex  transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
              >
                {({ close }) => (
                  <div className="">
                    <div className="">
                      <ul>
                        {searchable && (<li className="py-2 px-3 border-t border-t-gray-200">
                          
                            <SearchInput
                              placeholder={searchPlaceholder}
                              data={allOptions}
                              setter={setSelectOptions}
                              attributes={["title"]}
                            />
                        </li>
                          )}

                        <li
                          onClick={() => {
                            close();
                            onChange("");
                            setSelectedOption(() => "");
                          }}
                          value=""
                          className="flex-row cursor-pointer hover:bg-gray-100 py-2 px-3 border-t-gray-200 flex items-center"
                        >
                          <span onClick={close} className="text-sm capitalize">
                            {title}
                          </span>
                        </li>
                        {selectOptions?.length > 0 ? (
                          selectOptions?.map((option, index) => (
                            <li
                              key={option.value}
                              onClick={() => {
                                close();
                                if (multiple) {
                                  setSelectedOptionsList((current) => [
                                    ...current,
                                    option,
                                  ]);
                                  setSelectOptions((current) => [
                                    ...current.filter(
                                      (selectedOption, _) =>
                                        selectedOption != option
                                    ),
                                  ]);
                                } else {
                                  onChange(option.value);
                                  setSelectedOption(() => option);
                                }
                              }}
                              value={option.value}
                              className="flex-row cursor-pointer hover:bg-gray-100 py-2 px-3 border-t border-t-gray-200 flex items-center"
                            >
                              <span
                                onClick={close}
                                className="text-sm capitalize"
                              >
                                {option.title}
                              </span>
                            </li>
                          ))
                        ) : (
                          <li className="py-2 px-3 border-t border-t-gray-200 text-center">
                            No option to select
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                )}
              </PopoverPanel>
            </Popover>
            {multiple ? (
              <SelectedOptions
                options={selectedOptionsList}
                setSelectedOptions={setSelectedOptionsList}
                setOriginalOptions={setSelectOptions}
              />
            ) : (
              ""
            )}
          </>
        </div>
      )}
    </>
  );
}

export default Select;
