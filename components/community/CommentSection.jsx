import React, { useEffect, useState } from "react";
import CircularLoading from "../CircularLoading";
import CommentCard from "./CommentCard";
import CommentView from "./CommentView";
import { useUserContext } from "../../contexts/UserContext";
import { InputBase } from "@mui/material";
import Button from "../Button";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { GET, POST } from "../../utils/request";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { styles } from "../../utils/styles";
import useResizeObserver from "use-resize-observer";

function CommentSection({ status }) {
  const { user } = useUserContext();
  const [comments, setComments] = useState(null);
  const [activeComment, setActiveComment] = useState(null);
  const { setSnackBarContext } = useSnackBarContext();
  const { ref, width, height } = useResizeObserver();


  useEffect(() => {
    if (status) {
      GET({
        url: "/community/comments",
        params: { status_id: status.id },
      })
        .then((response) => {
          setIsLoading(() => false);
          if (response["status"] == "success") {
            setComments(() => response.comments);
          } else if (response["status"] == "error") {
            toastMessage("error", response["error"]);
          }
        })
        .catch((error) => {
          toastMessage("error", error);
          setIsLoading(() => false);
        });

      POST({
        url: "/community/view",
        body: { status_id: status.id, content_type: "status" },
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
  }, [status]);

  useEffect(() => {
    if (status) {
      setReplyForm((current) => ({
        ...current,
        status: status.id,
      }));
    }
  }, [status]);

  const [replyForm, setReplyForm] = useState({
    text: "",
    user: user?.user,
    status: "",
  });

  useEffect(() => {
    if (status) {
      setReplyForm((current) => ({
        ...current,
        status: status.id,
      }));
    }
  }, [status]);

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

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { setIsLoading } = useLoadingContext();
  const submitReplyForm = () => {
    setIsLoading(() => true);

    POST({
      url: "/community/comments",
      body: replyForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Reply posted",
          }));
          setReplyForm((current) => ({
            ...current,
            text: "",
          }));
          setComments(() => response.comments);
          // toastMessage("success", "Reply posted successfully");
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
    <section className="bg-white antialiased" ref={ref}>
      {activeComment && (
        <CommentView
          status={status}
          commentId={activeComment.id}
          width={width}
          comments={comments}
          setActiveComment={setActiveComment}
          setComments={setComments}
        />
      )}
      {user && (
        <div className="md:p-4 p-2 border-b border-neutral-100 pt-22">
          <div className="flex flex-row gap-2 ">
            <div className="">
              {user?.avatar ? (
                <img
                  className="md:w-10 md:h-10 w-10 h-10 rounded-full"
                  src={ENDPOINT + user.avatar}
                />
              ) : (
                <div className="md:w-10 md:h-10 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
                  {user?.first_name[0]}
                </div>
              )}
            </div>

            <div className="flex-1">
              <div className="border-b border-neutral-100">
                <InputBase
                  value={replyForm.text}
                  style={{ paddingTop: "10px"}}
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
            </div>
          </div>
          <div className="flex justify-end mt-3">
            <Button
              text={"Reply"}
              type={"button"}
              onClick={submitReplyForm}
              disabled={submitBtnDisabled}
            />
          </div>
        </div>
      )}
      <div className="max-w-2xl">
        {comments != null ? (
          comments.length ? (
            comments.map((comment) => (
              <CommentCard
                key={comment.id}
                comment={comment}
                setActiveComment={setActiveComment}
              />
            ))
          ) : (
            <p className="text-center py-10">No comment</p>
          )
        ) : (
          <CircularLoading />
        )}
      </div>
    </section>
  );
}

export default CommentSection;
