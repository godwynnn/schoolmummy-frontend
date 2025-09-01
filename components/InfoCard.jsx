import { InfoOutline } from "@mui/icons-material";
import React from "react";

function InfoCard({ message, status }) {
    let backgroundColor = ''
    if (status === "error") {
        backgroundColor = "bg-red-50";
    }
    else if (status === "info") {
        backgroundColor = "bg-blue-50";
    }
    else if (status === "success") {
        backgroundColor = "bg-green-50";
    } else if (status === "warning") {
        backgroundColor = "bg-amber-50";
    }
    else {
        backgroundColor = "bg-blue-50";
    }
  return (
    <div className={`${backgroundColor} text-xs text-black px-2 py-3 rounded-lg md:w-md flex gap-2`}>
      <p>
        <InfoOutline fontSize="small" />{" "}
      </p>

      <span>{message}</span>
    </div>
  );
}

export default InfoCard;
