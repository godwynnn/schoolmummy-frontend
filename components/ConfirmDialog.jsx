import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useConfirmContext } from "../contexts/ConfirmDialogContext";

export default function ConfirmDialog() {
  const { confirmStatus, setConfirmStatus } = useConfirmContext();

  const handleClose = () => {
    setConfirmStatus((current) => ({ isOpen: false }));
    // onClose()
  };
  const handleAccept = () => {
    setConfirmStatus((current) => ({ isOpen: false }));
    confirmStatus.onAccept();
  };

  return (
    <React.Fragment>
      <Dialog
        open={confirmStatus.isOpen}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle
          id="alert-dialog-title"
          className={`${confirmStatus.status == "danger"? "text-red-500":'text-teal-600'}`}
        >
          {confirmStatus.title}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {confirmStatus.message}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleAccept} autoFocus>
            Proceed
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
