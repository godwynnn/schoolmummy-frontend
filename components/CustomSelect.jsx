import { Autocomplete, Box, Chip, Popper, TextField } from "@mui/material";
import { useEffect, useMemo, useState } from "react";

/* ---------------- Popper that renders outside modal ---------------- */
function BodyPopper(props) {
  return (
    <Popper
      {...props}
      container={typeof document !== "undefined" ? document.body : undefined}
      style={{
        ...props.style,
        zIndex: 3001, // always above modal
        pointerEvents: "auto", // ensure dropdown captures clicks
      }}
    />
  );
}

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
  className = "w-full",
}) {
  const [inputValue, setInputValue] = useState("");

  /* ---------------- RESOLVE FINAL VALUE ---------------- */
  const resolvedValue =
    value !== undefined && value !== null && value !== ""
      ? value
      : (selected ?? (multiple ? [] : ""));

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
      blurOnSelect={multiple ? false : undefined}
      clearOnBlur={false}
      size="small"
      freeSolo={creatable}
      options={options}
      value={selectedOptions}
      inputValue={inputValue}
      className={className}
      PopperComponent={BodyPopper}
      /* ---------------- SELECTION ---------------- */
      onChange={(event, newValue) => {
        if (multiple) {
          const final = newValue.map((v) =>
            typeof v === "string" ? v : v.value,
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
        typeof option === "string" ? option : option.title || option.value
      }
      isOptionEqualToValue={(opt, val) => opt?.value === val?.value}
      renderOption={(props, option) => (
        <Box component="li" {...props}>
          {option.title || option.value}
        </Box>
      )}
      /* ---------------- MULTI-SELECT CHIPS ---------------- */
      renderTags={(tagValue, getTagProps) => (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
          {tagValue.map((option, index) => (
            <Chip
              {...getTagProps({ index })}
              key={option.value}
              label={option.title || option.value}
              size="small"
              sx={{
                maxWidth: "100%",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
            />
          ))}
        </Box>
      )}
      /* ---------------- INPUT ---------------- */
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
