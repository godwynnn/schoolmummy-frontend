import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function AttachmentLightbox({ isOpen, onClose, src, index = 0 }) {
  if (!src) return null;

  // Normalize to array
  const images = Array.isArray(src) ? src : [src];

  return (
    <Lightbox
      open={isOpen}
      close={onClose}
      index={index}
      slides={images.map((url) => ({ src: url }))}
      controller={{ closeOnBackdropClick: true }}
    />
  );
}
