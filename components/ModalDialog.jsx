import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { useModalContext } from "../contexts/ModalContext";
import { XMarkIcon } from "@heroicons/react/20/solid";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

function ModalDialog() {
  //   const [open, setOpen] = React.useState(false);
  //   const handleOpen = () => setOpen(true);
  //   const handleClose = () => setOpen(false);
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();
  console.log(isOpen)
  return (
    <div>
      <Modal
        className="flex flex-wrap items-center justify-center border-0"
        // onClick={() =>
        //   setModalStatus((current) => ({ ...current, isOpen: false }))
        // }
        open={isOpen}
        onClose={onClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          className={
            " p-10 outline-0 relative w-full md:w-lg h-screen overflow-y-scroll"
          }
        >
          <div className="bg-white rounded-2xl p-5">

          <div className="flex flex-row justify-items-center justify-between border-b border-b-neutral-300 pb-2">
          <Typography id="modal-modal-title" variant="h6" component="h2">
            <p className="font-semibold">{title}</p>
          </Typography>

          <XMarkIcon
            className="cursor-pointer"
            width={25}
            onClick={() =>
              setModalStatus((current) => ({ isOpen: false }))
            }
          ></XMarkIcon>
          </div>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            {content}
          </Typography>
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default ModalDialog;
