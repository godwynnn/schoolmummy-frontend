import React from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const LightboxPreview = ({ open, slides, onClose }) => {
  if (!slides || slides.length === 0) return null;

  return (
    <Lightbox
      open={open}
      close={onClose}
      slides={slides}
      render={{
        slide: ({ slide }) => (
          <img
            src={slide.src}
            alt="preview"
            className="max-h-[90vh] mx-auto rounded-lg"
          />
        ),
      }}
    />
  );
};

export default LightboxPreview;
