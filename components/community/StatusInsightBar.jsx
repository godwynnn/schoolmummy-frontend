import React, { useState } from "react";
import {
  ChatBubbleOutline,
  ChatOutlined,
  Favorite,
  FavoriteBorderOutlined,
  LinkOutlined,
  SensorsOutlined,
} from "@mui/icons-material";
import { roundUpToOneDecimal } from "../../utils/utils";
import { useUserContext } from "../../contexts/UserContext";
import toastMessage from "../../utils/toast";
import { POST } from "../../utils/request";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
function StatusInsightBar({
  likes,
  replies,
  views,
  link,
  hideComment,
  content_type,
  status_id,
  content,
  hideLike,
  hideView,
  hideLink,
}) {
  const { user } = useUserContext();
  const [isLiked, setIsLiked] = useState(
    content.liked_by.includes(user?.user) ? true : false
  );
  const { setSnackBarContext } = useSnackBarContext();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(link);
    setSnackBarContext(() => ({
      isOpen: true,
      message: "Link copied",
    }));
  };
  const submitReact = (action) => {
    POST({
      url: "/community/react",
      body: {
        content_type: content_type,
        content_id: content.uuid,
        action: action,
        status_id: status_id,
      },
    })
      .then((response) => {
        // setIsLoading(() => false);
        if (response["status"] == "success") {
          setIsLiked((current) => !current);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  return (
    <div className="flex flex-row justify-between">
      {!hideComment && (
        <div>
          <button
          disabled={!user}
            aria-label="Comment"
            title="Comment"
            className="flex flex-row gap-1 items-center justify-center cursor-pointer hover:bg-blue-100 hover:text-blue-600 text-gray-500 h-8 px-3 rounded-full"
          >
            <ChatOutlined fontSize="" />{" "}
            <span className="text-xs">
              {" "}
              {replies > 999
                ? roundUpToOneDecimal(replies / 1000) + "k"
                : replies}
            </span>
          </button>
        </div>
      )}
      {!hideLike && (
        <div>
          <button
          disabled ={!user}
            onClick={(e) => {
              e.stopPropagation();
              submitReact(isLiked ? "unlike" : "like");
            }}
            aria-label="Like"
            title="Like"
            className="flex flex-row gap-1 items-center justify-center cursor-pointer hover:bg-pink-100 hover:text-pink-600 text-gray-500 h-8 px-3 rounded-full"
          >
            {isLiked ? (
              <Favorite fontSize="" className="text-pink-600" />
            ) : (
              <FavoriteBorderOutlined fontSize="" />
            )}
            <span className="text-xs">
              {" "}
              {likes > 999 ? roundUpToOneDecimal(likes / 1000) + "k" : likes}
            </span>
          </button>
        </div>
      )}
      {!hideView && (
        <div>
          <button
            aria-label="View"
            title="View"
            className="flex flex-row gap-1 items-center justify-center cursor-pointer hover:bg-green-100 hover:text-green-600 text-gray-500 h-8 px-3 rounded-full"
          >
            <SensorsOutlined fontSize="" className="" />{" "}
            <span className="text-xs">
              {" "}
              {views > 999
                ? roundUpToOneDecimal(views / 1000) + "k"
                : views}{" "}
            </span>
          </button>
        </div>
      )}
      {!hideLink && (
        <div>
          <button
            onClick={(e)=>{
              e.stopPropagation()
              copyToClipboard()
            }}
            aria-label="Copy"
            title="Copy"
            className="flex flex-row gap-1 items-center cursor-pointer hover:bg-blue-100 hover:text-blue-500 text-gray-500 h-9 w-9 flex items-center justify-center rounded-full"
          >
            <LinkOutlined fontSize="" />
          </button>
        </div>
      )}
    </div>
  );
}

export default StatusInsightBar;
