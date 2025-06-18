import { styled } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';

const BorderlessInput = styled(InputBase)(({ theme }) => ({
  input: {
    '::placeholder': {
      color: theme.palette.grey[900],
      opacity: 0.5, // default is 0.54 for most browsers
    },
  },
}));

export default BorderlessInput