import React from "react";
import ChatMessage from "./ChatMessage2";

const ChatMessageGroup = ({ messages, profile }) => {
  const userLocale = navigator.language || "en-US";

  const formatTime = (date) =>
    new Intl.DateTimeFormat(userLocale, {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));

  return (
    <div className="flex flex-col space-y-1">
      {messages.map((msg, idx) => (
        <ChatMessage
          key={msg.id || idx}
          msg={msg}
          profile={profile}
          formatTime={formatTime}
          isFirst={idx === 0}
        />
      ))}
    </div>
  );
};

export default ChatMessageGroup;
