import { Autocomplete, Box, Chip, TextField } from "@mui/material";

export default function CustomSelect({
  options = [],
  multiple = false,
  value,        // controlled value from parent
  selected,     // default value
  onChange,
  label = "Select",
  placeholder = "Choose...",
  searchable = true,
  creatable = false,
}) {

  // Normalize defaults
  const defaultSelected = multiple
    ? (Array.isArray(selected) ? selected : [])
    : selected || null;

  // Resolve displayed value (controlled > default)
  const resolvedValue =
    value !== undefined && value !== null && value !== ""
      ? value
      : defaultSelected;

  // Convert resolvedValue to actual option objects
  const selectedOptions = multiple
    ? (Array.isArray(resolvedValue) ? resolvedValue : []).map((v) => {
        const found = options.find((opt) => opt.value === v);
        return found || { value: v, title: v }; // support creatable
      })
    : (() => {
        if (!resolvedValue) return null;
        const found = options.find((opt) => opt.value === resolvedValue);
        return found || { value: resolvedValue, title: resolvedValue };
      })();

  return (
    <Autocomplete
      multiple={multiple}
      disableCloseOnSelect={multiple}
      disablePortal
      freeSolo={creatable}
      size="small"
      options={options}
      value={selectedOptions}
      

      /**
       * --------------------------------------------
       * 1️⃣ Fires when selecting an option or Chip
       * --------------------------------------------
       */
      onChange={(event, newValue) => {
        if (multiple) {
          const final = newValue.map((v) =>
            typeof v === "string" ? v : v?.value
          );
          onChange(final);
        } else {
          if (typeof newValue === "string") onChange(newValue);
          else onChange(newValue ? newValue.value : "");
        }
      }}

      /**
       * --------------------------------------------
       * 2️⃣ Fires on each keystroke (THIS IS THE FIX)
       * --------------------------------------------
       * - Ensures controlled input updates parent
       * - Only triggers during typing
       */
      onInputChange={(event, newInputValue, reason) => {
        if (reason === "input") {
          if (!multiple) {
            onChange(newInputValue); // update parent immediately
          }
        }
      }}

      getOptionLabel={(option) =>
        typeof option === "string" ? option : option.title || option.value
      }
      isOptionEqualToValue={(opt, val) => opt.value === val?.value}

      renderOption={(props, option) => (
        <Box component="li" {...props}>
          {option.title || option.value}
        </Box>
      )}

      renderTags={(tagValue, getTagProps) =>
        tagValue.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option.value || option.title}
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
