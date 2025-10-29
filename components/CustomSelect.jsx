import { Autocomplete, Box, Chip, TextField } from "@mui/material";

export default function CustomSelect({
  options = [],
  multiple = false,
  value,
  onChange,
  label = "Select",
  placeholder = "Choose...",
  searchable = true,
}) {
  // 🔹 Map incoming plain values to option objects for Autocomplete
  const selectedOptions = multiple
    ? options.filter((opt) => value?.includes(opt.value))
    : options.find((opt) => opt.value === value) || null;

  return (
    <Autocomplete
      multiple={multiple}
      disableCloseOnSelect={multiple}
      size="small"
      options={options}
      
      // 🔹 Pass mapped option objects to Autocomplete
      value={selectedOptions}
      onChange={(event, newValue) => {
        if (multiple) {
          // return array of plain values
          onChange(newValue.map((opt) => opt.value));
        } else {
          // return single plain value or null
          onChange(newValue ? newValue.value : null);
        }
      }}
      getOptionLabel={(option) => {
        if (!option) return "";
        if (option.title) return option.title;
        if (option.value) return String(option.value);
        return "";
      }}
      isOptionEqualToValue={(opt, val) => opt.value === val?.value}
      renderOption={(props, option) => (
        <Box
          component="li"
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
          {...props}
        >
          {option.node && <span>{option.node}</span>}
          <span>{option.title || option.value}</span>
        </Box>
      )}
      renderTags={(tagValue, getTagProps) =>
        tagValue.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option.value}
            label={
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                {option.node && <span>{option.node}</span>}
                <span>{option.title || option.value}</span>
              </Box>
            }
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
            readOnly: !searchable, // 🔹 make search optional
          }}
        />
      )}
    />
  );
}
