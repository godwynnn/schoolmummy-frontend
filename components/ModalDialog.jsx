import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useModalContext } from "../contexts/ModalContext";

export default function ModalDialog() {
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();

  const handleClose = () => {
    setModalStatus((current) => ({ ...current, isOpen: false }));
    onClose?.();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && handleClose()} modal={false}>
      <Dialog.Portal>
        {/* ✅ Custom overlay (always visible) */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999]"
            onClick={handleClose}
          />
        )}

        {/* Content */}
        <Dialog.Content
          className="
            fixed top-1/2 left-1/2 z-[1000]
            w-[90%] max-w-lg
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl bg-white p-6 shadow-xl
            focus:outline-none
            data-[state=open]:animate-scaleIn
            data-[state=closed]:animate-scaleOut
          "
        >
          {/* Header */}
          <div className="flex justify-between items-start border-b pb-3 mb-4">
            <Dialog.Title className="font-semibold text-lg text-gray-900">
              {title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={18} />
              </button>
            </Dialog.Close>
          </div>

          {/* Body */}
          <div className="max-h-[70vh] overflow-y-auto">{content}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
