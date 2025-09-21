import React from "react";
import ChatMessage from "./ChatMessage";
import ChatDateHeader from "./ChatDateHeader";

const ChatMessageList = ({ messages, classroom, onImageClick }) => {
  // Group messages by date (YYYY-MM-DD)
  const groupedByDate = messages.reduce((groups, msg) => {
    const dateKey = new Date(msg.date_time_added).toLocaleDateString();
    if (!groups[dateKey]) groups[dateKey] = [];
    groups[dateKey].push(msg);
    return groups;
  }, {});

  const userLocale = navigator.language || "en-US";
  const formatTime = (date) =>
    new Intl.DateTimeFormat(userLocale, {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));

  return (
    <div className="space-y-6">
      {Object.entries(groupedByDate).map(([dateKey, dayMessages]) => (
        <div key={dateKey}>
          {/* Date header */}
          <ChatDateHeader date={dateKey} />

          {/* Messages for this date */}
          <div className="space-y-1 mt-2">
            {dayMessages.map((msg, idx) => {
              const prevMsg = dayMessages[idx - 1];
              const isFirst =
                !prevMsg || prevMsg.sender.id !== msg.sender.id;

              return (
                <ChatMessage
                  key={msg.id || idx}
                  msg={msg}
                  classroom={classroom}
                  formatTime={formatTime}
                  isFirst={isFirst}
                  onImageClick={onImageClick}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatMessageList;
