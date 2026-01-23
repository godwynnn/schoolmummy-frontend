import { Autocomplete, Box, Chip, TextField } from "@mui/material";
import { useEffect, useMemo, useState } from "react";


export default function CustomSelect({
  options = [],
  multiple = false,
  value,
  selected,
  onChange,
  label = "Select",
  placeholder = "Choose...",
  searchable = true,
  creatable = false,
  className="w-full"
}) {
  const [inputValue, setInputValue] = useState("");

  /* ---------------- RESOLVE FINAL VALUE ---------------- */
  const resolvedValue =
    value !== undefined && value !== null && value !== ""
      ? value
      : selected ?? (multiple ? [] : "");

  /* ---------------- MAP PRIMITIVES → OPTION OBJECTS ---------------- */
  const selectedOptions = useMemo(() => {
    if (multiple) {
      return Array.isArray(resolvedValue)
        ? resolvedValue
            .map((v) => {
              const found = options.find((o) => o.value === v);
              if (found) return found;
              if (creatable) return { value: v, title: v };
              return null;
            })
            .filter(Boolean)
        : [];
    }

    if (!resolvedValue) return null;

    const found = options.find((o) => o.value === resolvedValue);
    if (found) return found;

    return creatable ? { value: resolvedValue, title: resolvedValue } : null;
  }, [resolvedValue, options, multiple, creatable]);

  /* ---------------- SYNC INPUT TEXT FROM VALUE ---------------- */
  useEffect(() => {
    if (multiple) {
      setInputValue("");
      return;
    }

    if (!selectedOptions) {
      setInputValue("");
      return;
    }

    setInputValue(selectedOptions.title || selectedOptions.value);
  }, [selectedOptions, multiple]);

  return (
    <Autocomplete
      multiple={multiple}
      disableCloseOnSelect={multiple}
      disablePortal
      size="small"
      options={options}
      freeSolo={creatable}
      value={selectedOptions}
      inputValue={inputValue}
      className={className}
      

      /* ---------------- SELECTION ---------------- */
      onChange={(event, newValue) => {
        if (multiple) {
          const final = newValue.map((v) =>
            typeof v === "string" ? v : v.value
          );
          onChange(final);
          return;
        }

        if (typeof newValue === "string") {
          if (creatable) onChange(newValue);
        } else {
          onChange(newValue ? newValue.value : "");
        }
      }}

      /* ---------------- TYPING ---------------- */
      onInputChange={(event, newInputValue, reason) => {
        if (reason !== "input") return;

        setInputValue(newInputValue);

        if (creatable && !multiple) {
          onChange(newInputValue);
        }
      }}

      getOptionLabel={(option) =>
        typeof option === "string"
          ? option
          : option.title || option.value
      }

      isOptionEqualToValue={(opt, val) =>
        opt?.value === val?.value
      }

      renderOption={(props, option) => (
        <Box component="li" {...props}>
          {option.title || option.value}
        </Box>
      )}

      renderTags={(tagValue, getTagProps) =>
        tagValue.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option.value}
            label={option.title || option.value}
          />
        ))
      }

      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          inputProps={{
            ...params.inputProps,
            readOnly: !searchable,
          }}
        />
      )}
    />
  );
}
