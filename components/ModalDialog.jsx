import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useModalContext } from "../contexts/ModalContext";

export default function ModalDialog() {
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();

  const handleClose = () => {
    setModalStatus(false);
    onClose?.();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setModalStatus}>
      <Dialog.Portal>
        {/* Backdrop (clickable to close) */}
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999]" />

        {/* Modal Content */}
        <Dialog.Content
          className="
            fixed top-1/2 left-1/2 z-[1000]
            w-[90%] max-w-3xl
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl bg-white p-4 shadow-xl
            focus:outline-none
            data-[state=open]:animate-scaleIn
            data-[state=closed]:animate-scaleOut
          "
        >
          {/* Header */}
          <div className="flex justify-between items-start border-b border-b-gray-200 pb-3 mb-4">
            <Dialog.Title className="font-semibold text-lg text-gray-700">
              {title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </Dialog.Close>
          </div>

          {/* Body */}
          <div className="max-h-[70vh] overflow-y-auto pt-2">{content}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
