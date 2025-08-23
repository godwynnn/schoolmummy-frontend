import React, { useEffect, useState } from "react";
import SearchInput from "./SearchInput";
import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  useTheme,
} from "@mui/material";
import { select } from "@material-tailwind/react";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

// function getStyles(title, optionTitles, theme) {
//   return {
//     fontWeight: optionTitles.includes(title)
//       ? theme.typography.fontWeightMedium
//       : theme.typography.fontWeightRegular,
//   };
// }

function CustomSelect({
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
  console.log(selected)
  const theme = useTheme();
  const [optionTitles, setOptionTitles] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const handleChange = (event) => {
    onChange(event.target.value);
    const {
      target: { value },
    } = event;
    setOptionTitles(typeof value === "string" ? value.split(",") : value);
    setSelectedOption(() => value);
  };

  const [allOptions, setAllOptions] = useState(options?.options);

  useEffect(() => {
    setAllOptions(() => options?.options);
  }, [options?.options]);

  useEffect(() => {
    if (selected) {
      if (multiple) {
        if (selected?.options) {
          setOptionTitles(() =>
            selected?.options?.map((option) => option.value)
          );
        } 
      }
      else setSelectedOption(() => selected.value);
    }
  }, []);

  // useEffect(() => {
  // }, [options.options]);

  return (
    <>
      {allOptions?.length > 0 && (
        <div className="relative">
          <FormControl fullWidth>
            <InputLabel id={name + "label"}>{label}</InputLabel>
            {multiple ? (
              <Select
                required={required}
                fullWidth
                labelId={name + "label"}
                id={name}
                label={label}
                multiple
                value={optionTitles}
                onChange={handleChange}
                input={<OutlinedInput id={name} label={label} />}
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {selected.map((selected) => (
                      <Chip
                        key={selected}
                        label={
                          allOptions?.filter(
                            (option) => option.value == selected
                          )[0].title
                        }
                      />
                    ))}
                  </Box>
                )}
                MenuProps={MenuProps}
              >
                {allOptions.map((option) => (
                  <MenuItem
                    key={option.value}
                    value={option.value}
                    sx={{
                      fontFamily: "poppins",
                    }}
                    // style={getStyles(option.title, optionTitles, theme)}
                  >
                    {option.title}
                  </MenuItem>
                ))}
              </Select>
            ) : (
              <>
                <Select
                  required={required}
                  fullWidth
                  labelId={name + "label"}
                  id={name}
                  value={selectedOption}
                  label={label}
                  onChange={handleChange}
                >
                  {allOptions.map((option) => (
                    <MenuItem
                      key={option.value}
                      value={option.value}
                      // style={getStyles(option.title, optionTitles, theme)}
                    >
                      {option.title}
                    </MenuItem>
                  ))}
                </Select>
              </>
            )}
          </FormControl>
        </div>
      )}
    </>
  );
}

export default CustomSelect;
