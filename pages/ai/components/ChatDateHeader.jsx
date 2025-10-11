import React from "react";

const ChatDateHeader = ({ date }) => {
  const userLocale = navigator.language || "en-US";
  const formattedDate = new Intl.DateTimeFormat(userLocale, {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

  return (
    <div className="flex justify-center my-2">
      <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full">
        {formattedDate}
      </span>
    </div>
  );
};

export default ChatDateHeader;
