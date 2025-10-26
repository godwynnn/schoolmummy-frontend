import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Button from "../components/Button";
import { useConfirmContext } from "../contexts/ConfirmDialogContext";

export default function ConfirmDialog() {
  const { confirmStatus, setConfirmStatus } = useConfirmContext();

  const handleClose = () => setConfirmStatus({ isOpen: false });
  const handleAccept = () => {
    setConfirmStatus({ isOpen: false });
    confirmStatus?.onAccept?.();
  };

  return (
    <Dialog.Root open={confirmStatus.isOpen} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50" />
        <Dialog.Content
          className="fixed top-1/2 left-1/2 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b pb-3 mb-3">
            <Dialog.Title
              className={`text-lg font-semibold ${
                confirmStatus.status === "danger"
                  ? "text-red-600"
                  : "text-gray-900 dark:text-white"
              }`}
            >
              {confirmStatus.title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X size={20} />
              </button>
            </Dialog.Close>
          </div>

          {/* Body */}
          <Dialog.Description className="text-gray-500 dark:text-gray-400 mb-4">
            {confirmStatus.message}
          </Dialog.Description>

          {/* Footer */}
          <div className="flex justify-end gap-3">
            <Button
              text="Decline"
              variant="outline"
              onClick={handleClose}
            />
            <Button
              text="I Accept"
              onClick={handleAccept}
              color={confirmStatus.status === "danger" ? "red" : "teal"}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
