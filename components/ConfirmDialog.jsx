import React from "react";
import { Modal, ModalBody } from "flowbite-react";
import CloseIcon from "@mui/icons-material/Close";
import { useConfirmContext } from "../contexts/ConfirmDialogContext";
import Button from "../components/Button"; // Your custom Button component

export default function ConfirmDialog() {
  const { confirmStatus, setConfirmStatus } = useConfirmContext();

  const handleClose = () => {
    setConfirmStatus({ isOpen: false });
  };

  const handleAccept = () => {
    setConfirmStatus({ isOpen: false });
    confirmStatus.onAccept();
  };

  return (
    <Modal
      show={confirmStatus.isOpen}
      size="md"
      popup
      onClose={handleClose}
      className="fixed top-0 left-0 right-0 z-50 w-full p-4 overflow-x-hidden overflow-y-auto h-[calc(100%-1rem)] max-h-full"
    >
      <div className="relative w-full max-w-md max-h-full">
        <div className="relative bg-white rounded-lg shadow-sm dark:bg-gray-700">
          {/* Header */}
          <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t border-gray-200 dark:border-gray-600">
            <h3
              className={`text-xl font-medium ${
                confirmStatus.status === "danger"
                  ? "text-red-500"
                  : "text-gray-900 dark:text-white"
              }`}
            >
              {confirmStatus.title}
            </h3>
            <button
              type="button"
              onClick={handleClose}
              className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
            >
              <CloseIcon fontSize="small" />
              <span className="sr-only">Close modal</span>
            </button>
          </div>

          {/* Body */}
          <ModalBody className="p-4 md:p-5 space-y-4">
            <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
              {confirmStatus.message}
            </p>
          </ModalBody>

          {/* Footer */}
          <div className="flex items-center gap-4 p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
            <Button
              onClick={handleAccept}
              text={'I accept'}
            />
            <Button
            variant="outline"
              onClick={handleClose}
              text={'Decline'}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
}
