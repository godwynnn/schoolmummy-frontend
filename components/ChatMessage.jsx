import React from "react";
import { Avatar } from "flowbite-react";
import ChatFileAttachment from "./ChatFileAttachment";
import { ENDPOINT } from "../utils/env"; // or same BASE used above

const ChatMessage = ({ msg, profile, formatTime, isFirst, onImageClick }) => {
  const isSender = msg.sender?.id === profile.user.id;
  const bubbleColor = msg.is_teacher ? "bg-blue-100" : isSender ? "bg-green-100" : "bg-gray-100";

  return (
    <div className={`flex mb-1 ${isSender ? "justify-end" : "justify-start"}`}>
      {/* avatar column */}
      {!isSender ? (
        <div className="w-10 flex-shrink-0">
          {isFirst && (
            <Avatar img={msg?.avatar ? ENDPOINT + msg.avatar : "/default-avatar.png"} rounded size="sm" className="mt-1" />
          )}
        </div>
      ) : (
        <div className="w-10 flex-shrink-0" />
      )}

      <div className="flex flex-col max-w-xs md:max-w-md">
        <div className={`p-2 rounded-2xl shadow ${bubbleColor} ${isSender ? "ml-auto" : "mr-auto"}`}>
          {/* file first */}
          {msg.file && <ChatFileAttachment msg={msg} onImageClick={onImageClick} />}

          {/* text under file */
            msg.text && <div className="text-sm mt-1">{msg.text}</div>
          }
        </div>

        <div className={`text-[10px] text-gray-500 mt-1 ${isSender ? "text-right" : "text-left"}`}>
          {formatTime(msg.date_time_added)}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
