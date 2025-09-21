import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useState } from "react";
import { useSnackBarContext } from "../contexts/SnackBarContext";

export default function CustomSnackBar() {
  const {
    snackBarContext: { isOpen, onClose, message, status },
    setSnackBarContext,
  } = useSnackBarContext();

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setSnackBarContext(false);
  };

  return (
    <div>
      {/* <Button onClick={handleClick}>Open Snackbar</Button> */}
      <Snackbar open={isOpen} anchorOrigin={{vertical:'top',horizontal:'center'}} autoHideDuration={2000} onClose={handleClose}>
        <Alert
          // onClose={handleClose}
          icon={false}
          severity={`${status || "success"}`}
          variant="filled"
          className="bg-gray-700"
          sx={{ width: "100%",backgroundColor: '#364153',fontWeight:'normal'}}
        >
          {message}
        </Alert>
      </Snackbar>
    </div>
  );
}
