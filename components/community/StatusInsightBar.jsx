import React from "react";
import {
  ChatBubbleOutline,
  FavoriteBorderOutlined,
  LinkOutlined,
  SensorsOutlined,
} from "@mui/icons-material";
import { roundUpToOneDecimal } from "../../utils/utils";
function StatusInsightBar({ likes, replies, views }) {
  return (
    <div className="flex flex-row justify-between">
      <div>
        <p
          aria-label="Like"
          title="Like"
          className="flex flex-row gap-1 items-center justify-center cursor-pointer hover:bg-pink-100 hover:text-pink-600 text-gray-500 h-8 px-3 rounded-full"
        >
          <FavoriteBorderOutlined fontSize="small" />
          <span className="text-sm"> {likes > 999 ? roundUpToOneDecimal(likes/1000)+'k':likes}</span>
        </p>
      </div>
      <div>
        <p
          aria-label="Like"
          title="Like"
          className="flex flex-row gap-1 items-center justify-center cursor-pointer hover:bg-blue-100 hover:text-blue-600 text-gray-500 h-8 px-3 rounded-full"
        >
          <ChatBubbleOutline fontSize="small" />{" "}
          <span className="text-sm"> {replies > 999 ?  roundUpToOneDecimal(replies/1000)+'k':replies}</span>
        </p>
      </div>
      <div>
        <p
          aria-label="Like"
          title="Like"
          className="flex flex-row gap-1 items-center justify-center cursor-pointer hover:bg-green-100 hover:text-green-600 text-gray-500 h-8 px-3 rounded-full"
        >
          <SensorsOutlined fontSize="small" className="" />{" "}
          <span className="text-sm"> {views > 999 ?  roundUpToOneDecimal(views/1000)+'k':views} </span>
        </p>
      </div>
      <div>
        <p
          aria-label="Copy"
          title="Copy"
          className="flex flex-row gap-1 items-center cursor-pointer hover:bg-blue-100 hover:text-blue-500 text-gray-500 h-9 w-9 flex items-center justify-center rounded-full"
        >
          <LinkOutlined fontSize="small" />
        </p>
      </div>
    </div>
  );
}

export default StatusInsightBar;
