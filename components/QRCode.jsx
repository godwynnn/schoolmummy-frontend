import QRCodeStyling from "qr-code-styling";
import { useEffect, useRef } from "react";

export default function QRCode({ data, size = 120 }) {
  const qrRef = useRef(null);
  const qrCodeRef = useRef(null);

  useEffect(() => {
    if (!data || !qrRef.current) return;

    // Create once
    if (!qrCodeRef.current) {
      qrCodeRef.current = new QRCodeStyling({
        width: size,
        height: size,
        type: "svg", // ✅ IMPORTANT: avoids empty canvas
        data,
        dotsOptions: {
          color: "#000000",
          type: "rounded",
        },
        cornersSquareOptions: {
          type: "extra-rounded",
          color: "#000000",
        },
        cornersDotOptions: {
          type: "dot",
          color: "#000000",
        },
        backgroundOptions: {
          color: "#ffffff",
        },
      });

      qrRef.current.innerHTML = "";
      qrCodeRef.current.append(qrRef.current);
    } else {
      // Update data safely
      qrCodeRef.current.update({ data });
    }
  }, [data, size]);

  return <div ref={qrRef} />;
}
