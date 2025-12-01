import React from "react";
import { Avatar } from "flowbite-react";
import ChatFileAttachment from "./ChatFileAttachment";
import { ENDPOINT } from "../utils/env"; // or same BASE used above
import { useUserContext } from "../contexts/UserContext";

const ChatMessage = ({ msg, classroom, formatTime, isFirst, onImageClick }) => {
  const {user} = useUserContext()
  const isSender = msg.sender?.id === user.id;
  const bubbleColor = msg.sender?.id === classroom.user.id
    ? "bg-blue-200"
    : isSender
    ? "bg-green-100"
    : "bg-gray-100";

  return (
    <div className={`flex mb-1 gap-1 ${isSender ? "justify-end" : "justify-start"}`}>
      {/* avatar column */}
      {!isSender ? (
        <div className="w-10 flex-shrink-0">
          {isFirst &&
            (msg?.avatar ? (
              <Avatar
                img={
                  msg?.avatar ? ENDPOINT + msg.avatar : "/default-avatar.png"
                }
                rounded
                size="sm"
                className="mt-1"
              />
            ) : (
              <div className="md:w-10 md:h-10 h-10 w-10 rounded-full bg-blue-50 border-3 border-gray-100 items-center justify-center flex">
                <span className="text-xl">{msg.sender?.first_name[0]}</span>
              </div>
            ))}
        </div>
      ) : (
        <div className="w-10 flex-shrink-0" />
      )}

      <div className="flex flex-col max-w-xs md:max-w-md">
        <div
          className={`p-2 py-1 rounded-xl shadow leading-none ${bubbleColor} ${
            isSender ? "ml-auto" : "mr-auto"
          }`}
        >
          {/* file first */}
          {msg.file && (
            <ChatFileAttachment msg={msg} onImageClick={onImageClick} />
          )}

          {
            /* text under file */
            msg.text && <div className={`text-sm ${msg.file ?'mt-1':'mt-0'}`}>{msg.text}</div>
          }
        </div>

        <div
          className={`text-[10px] text-gray-500 mt-1 ${
            isSender ? "text-right" : "text-left"
          }`}
        >
          {formatTime(msg.date_time_added)}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
