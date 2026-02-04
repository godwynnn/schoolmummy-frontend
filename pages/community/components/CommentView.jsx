import { ArrowBackOutlined } from "@mui/icons-material";
import { InputBase } from "@mui/material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import LoginCard from "../../../components/LoginCard";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { ENDPOINT } from "../../../utils/env";
import { POST } from "../../../utils/request";
import { styles } from "../../../utils/styles";
import toastMessage from "../../../utils/toast";
import ReplyCard from "./ReplyCard";
import StatusInsightBar from "./StatusInsightBar";

function CommentView({
  status,
  commentId,
  width,
  comments,
  setComments,
  setActiveComment,
}) {
  const { user } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const [comment, setComment] = useState(null);
  const [replyForm, setReplyForm] = useState({
    text: "",
    user: user?.user,
    status: status?.id,
    comment: "",
  });
  const [showMoreComment, setShowMoreComment] = useState(false);
  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (comments) {
      setComment(
        (current) =>
          comments.filter((comment, _) => comment.id == commentId)[0],
      );
    }
  }, [comments]);

  useEffect(() => {
    if (status) {
      setReplyForm((current) => ({
        ...current,
        status: status.id,
      }));
    }
  }, [status]);

  useEffect(() => {
    if (comment) {
      setReplyForm((current) => ({
        ...current,
        comment: comment.id,
      }));
    }
  }, [comment]);

  useEffect(() => {
    if (user) {
      setReplyForm((current) => ({
        ...current,
        user: user.user,
      }));
    }
  }, [user]);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(replyForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });
    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [replyForm]);

  const submitReplyForm = () => {
    setIsLoading(() => true);

    POST({
      url: "/community/replies",
      body: replyForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setReplyForm((current) => ({
            ...current,
            text: "",
          }));
          setComments(() => response.comments);
          toast.success("Reply posted");
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      })
      .catch((response) => {
        toast.error(response.error || "An error occured");
        setIsLoading(() => false);
      });
  };

  useEffect(() => {
    if (comment) {
      POST({
        url: "/community/view",
        body: {
          status_id: status.id,
          content_type: "comment",
          content_id: comment?.id,
        },
      })
        .then((response) => {
          if (response["status"] == "success") {
          } else if (response["status"] == "error") {
          }
        })
        .catch((error) => {
          toastMessage("error", error);
          setIsLoading(() => false);
        });
    }
  }, [comment]);

  return comment ? (
    <div
      className="fixed z-10 h-screen top-15 w-full bg-white"
      style={{ width: width }}
    >
      {/* <div className="md:hidden">
        <LoginCard
          headerText={"Login now to join our Community"}
          subText={"Share your thoughts with our community"}
        />
      </div> */}
      <div className="p-2 flex flex-row gap-1 items-center">
        <button
          onClick={() => setActiveComment(null)}
          className=" items-center justify-center cursor-pointer hover:bg-gray-100 h-10 w-10 rounded-full"
        >
          <ArrowBackOutlined />
        </button>
        <p>Reply</p>
      </div>
      <div className="border-b border-gray-100 w-full md:px-3 md:pt-3 pt-2 px-2 relative z-0 overflow-y-auto h-[500px]">
        <div className="border-b border-gray-100 pb-3">
          <div
            className="flex flex-row gap-2 flex-wrap items-center relative z-0 cursor-pointer"
            onClick={() => navigate(`/p/${status.user.username}`)}
          >
            <div className="">
              {status.user.avatar ? (
                <img
                  className="md:w-10 md:h-10 w-10 h-10 rounded-full"
                  src={ENDPOINT + status.user.avatar}
                  alt={status?.user.first_name}
                />
              ) : (
                <div className="md:w-10 md:h-10 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
                  {status?.user.first_name[0]}
                </div>
              )}
            </div>
            <div className="flex-1 flex-col flex gap-1">
              <div className="flex-col flex flex-wrap md:gap-1 md:text-lg">
                <p className="font-semibold  text-gray-900 leading-none text-sm hover:underline">
                  {status.user.first_name} {status.user.last_name}
                </p>
                <p className="text-gray-500  leading-none text-sm">
                  {status.user.username && "@" + status.user.username}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-3 text-base">
            <p className="" style={{ whiteSpace: "pre-wrap" }}>
              {status.comment}
            </p>
          </div>
        </div>
        <div className="mt-2">
          <div className="flex flex-row gap-2 flex-wrap items-center relative z-0">
            <div className="">
              {comment.user.avatar ? (
                <img
                  className="md:w-10 md:h-10 w-10 h-10 rounded-full"
                  src={ENDPOINT + comment.user.avatar}
                  alt={comment?.user.first_name}
                />
              ) : (
                <div className="md:w-10 md:h-10 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
                  {comment?.user.first_name[0]}
                </div>
              )}
            </div>

            <div
              className="flex flex-col gap-2 flex-wrap relative z-0 cursor-pointer"
              onClick={() => navigate(`/p/${comment.user.username}`)}
            >
              <p className="font-semibold  text-gray-900 leading-none text-sm hover:underline">
                {comment.user.first_name} {comment.user.last_name}
              </p>
              <p className="text-gray-500  leading-none text-sm">
                {comment.user.username && "@" + comment.user.username}
              </p>
            </div>
          </div>
          <div className="w-full">
            <div className="mt-1 px-3">
              <p className="text-sm" style={{ whiteSpace: "pre-wrap" }}>
                {showMoreComment ? comment.text : comment.text.slice(0, 280)}
              </p>
              <div>
                {comment.text.length > 280 && (
                  <button
                    className="text-blue-500 text-sm cursor-pointer relative hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMoreComment((current) => !current);
                    }}
                  >
                    {showMoreComment ? "Show less" : "Show more"}
                  </button>
                )}
              </div>
            </div>
            <div className="mt-5 w-full">
              <StatusInsightBar
                likes={comment.liked_by.length}
                views={comment.viewed_by.length}
                replies={comment.replies.length}
                content={comment}
                status_id={comment.status}
                content_type={"comment"}
                hideLink
              />
            </div>
            <div>
              {comment.replies.map((reply, _) => (
                <ReplyCard reply={reply} key={reply.id} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div
        className="flex-1 p-3 fixed bottom-0 w-full pb-5 bg-white"
        style={{ width: width }}
      >
        {user ? (
          <>
            <div className="border-b border-neutral-100">
              <InputBase
                value={replyForm.text}
                style={{ ...styles }}
                multiline
                onChange={(event) => {
                  setReplyForm((current) => ({
                    ...current,
                    text: event.target.value,
                  }));
                }}
                maxRows={7}
                placeholder="Reply"
                fullWidth
              />
            </div>

            <div className="flex justify-end mt-3">
              <Button
                text={"Reply"}
                type={"button"}
                onClick={submitReplyForm}
                disabled={submitBtnDisabled}
              />
            </div>
          </>
        ) : (
          <LoginCard
            headerText={"Login now to join our Community"}
            subText={"Share your thoughts with our community"}
          />
        )}
      </div>
    </div>
  ) : (
    <CircularLoading />
  );
}

export default CommentView;
