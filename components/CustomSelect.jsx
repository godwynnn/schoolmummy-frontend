import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
} from "@mui/material";
import { useEffect, useState } from "react";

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

function CustomSelect({
  label,
  multiple,
  options,
  selected,
  onChange,
  id,
  name,
  required,
  disableOnSingle = true, // ✅ new prop (default: true, same as current behavior)
}) {
  const [optionTitles, setOptionTitles] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [allOptions, setAllOptions] = useState(options || []);

  useEffect(() => {
    setAllOptions(options || []);
  }, [options]);

  // Sync with incoming selected prop (no onChange here)
  useEffect(() => {
    if (selected) {
      if (multiple && selected.length) {
        const values = selected.map((o) => o.value);
        setOptionTitles(values);
      } else if (!multiple && selected?.value) {
        setSelectedOption(selected.value);
      }
    }
  }, [selected, multiple]);

  // Auto-select if only one option AND nothing selected yet
  useEffect(() => {
    if (allOptions.length === 1) {
      const onlyOption = allOptions[0];
      if (multiple) {
        if (!optionTitles.length) {
          setOptionTitles([onlyOption.value]);
          onChange([onlyOption.value]);
        }
      } else {
        if (!selectedOption) {
          setSelectedOption(onlyOption.value);
          onChange(onlyOption.value);
        }
      }
    }
  }, [allOptions, multiple, optionTitles.length, selectedOption, onChange]);

  const handleChange = (event) => {
    const {
      target: { value },
    } = event;

    if (multiple) {
      const newValues = typeof value === "string" ? value.split(",") : value;
      setOptionTitles(newValues);
      onChange(newValues);
    } else {
      setSelectedOption(value);
      onChange(value);
    }
  };

  if (!allOptions.length) return null;

  const shouldDisable = disableOnSingle && allOptions.length === 1; // ✅ logic extracted

  return (
    <div className="relative">
      <FormControl fullWidth>
        <InputLabel id={name + "label"}>{label}</InputLabel>

        {multiple ? (
          <Select
            required={required}
            fullWidth
            labelId={name + "label"}
            id={name}
            style={{ padding: 0 }}
            multiple
            value={optionTitles}
            onChange={handleChange}
            input={<OutlinedInput id={name} label={label} />}
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((val) => {
                  const opt = allOptions.find((o) => o.value === val);
                  return <Chip key={val} label={opt?.title || val} />;
                })}
              </Box>
            )}
            MenuProps={MenuProps}
            disabled={shouldDisable}
          >
            {allOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.title}
              </MenuItem>
            ))}
          </Select>
        ) : (
          <Select
            required={required}
            fullWidth
            labelId={name + "label"}
            id={name}
            value={selectedOption}
            style={{ padding: 0 }}
            label={label}
            onChange={handleChange}
            disabled={shouldDisable}
          >
            {allOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.title}
              </MenuItem>
            ))}
          </Select>
        )}
      </FormControl>
    </div>
  );
}

export default CustomSelect;
