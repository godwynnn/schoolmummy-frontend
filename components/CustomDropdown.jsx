import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

export default function CustomDropdown({
  label,
  value,
  onChange,
  options = [],
  size = 'small',
  className='m-1 w-full h-fit',
  // minWidth = 120,
  allowNone = false,
}) {
  return (
    <FormControl className={className}  size={size}>
      <InputLabel id="demo-select-small-label">{label}</InputLabel>
      <Select
        value={value}
        label={label}
        onChange={onChange}
      >
        {allowNone && (
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
        )}

        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.title}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
