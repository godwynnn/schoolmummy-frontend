// PDFViewer.js
import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";

const PDFURLThumbnail = ({ pdfUrl, width = 100 }) => {
  const [numPages, setNumPages] = React.useState(null);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div style={{ border: "1px solid #ccc", display: "inline-block" }}>
      <Document
        file={pdfUrl}
        loading={<div>Loading thumbnail...</div>}
        error={<div>Failed to load</div>}
      >
        <Page
          pageNumber={1}
          width={width}
          renderTextLayer={false}
          renderAnnotationLayer={false}
        />
      </Document>
    </div>
  );
};

export default PDFURLThumbnail;
