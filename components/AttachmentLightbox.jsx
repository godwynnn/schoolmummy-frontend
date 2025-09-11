// src/components/AttachmentLightbox.jsx
import React from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function AttachmentLightbox({ isOpen, onClose, src }) {
  if (!src) return null;

  return (
    <Lightbox
      open={isOpen}
      close={onClose}
      slides={[{ src }]}
      controller={{ closeOnBackdropClick: true }}
    />
  );
}
