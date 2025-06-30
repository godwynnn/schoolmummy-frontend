import { SearchOffOutlined } from "@mui/icons-material";
import React from "react";

function NotFound() {
  return (
    <div className="text-center p-5">
      <div className="no-file-found flex flex-col items-center justify-center py-8 px-4 text-center bg-gray-100 dark:bg-gray-800 rounded-lg">
        <SearchOffOutlined />
        <h3 className="text-xl font-medium mt-4 text-gray-700 dark:text-gray-200">
          Not found
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          What you are looking for does not exist or has been deleted.
        </p>
      </div>
    </div>
  );
}

export default NotFound;
