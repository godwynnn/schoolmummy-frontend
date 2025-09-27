import React from "react";
import { Download } from "@mui/icons-material";
import { pdf } from "@react-pdf/renderer";
import AttendanceDoc from "./AttendanceDoc";
import Button from "../../../components/Button";

function DownloadButton({ records }) {
  const handleDownload = async () => {
    const blob = await pdf(<AttendanceDoc records={records} />).toBlob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "teacher-attendance.pdf";
    link.click();
  };

  return <Button text="Download" icon={<Download />} onClick={handleDownload} />;
}

export default DownloadButton;
