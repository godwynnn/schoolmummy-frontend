import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { UseStatusesContext } from "../../contexts/community/StatusesContext";
import CircularLoading from "../../components/CircularLoading";
import Button from "../../components/Button";
import { InputBase } from "@mui/material";
import { styles } from "../../utils/styles";
import { useUserContext } from "../../contexts/UserContext";
import useResizeObserver from "use-resize-observer";
import { ArrowBackOutlined } from "@mui/icons-material";
import StatusInsightBar from "../../components/community/StatusInsightBar";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import CommentCard from "../../components/community/CommentCard";
import CommentView from "../../components/community/CommentView";
import { ENDPOINT } from "../../utils/env";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import LoginCard from "../../components/LoginCard";

function Status() {
  const [status, setStatus] = useState(null);
  const [comments, setComments] = useState(null);
  const [activeComment, setActiveComment] = useState(null);
  const navigate = useNavigate();
  const params = useParams();
  const statusId = params.id;
  const { statuses, setStatuses } = UseStatusesContext();
  const { user } = useUserContext();

  document.title = `${status?.user.username} - ${status?.comment.slice(
    0,
    10
  )} - SchoolMummy Community`;
  const [replyForm, setReplyForm] = useState({
    text: "",
    user: user?.user,
    status: "",
  });
  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { setSnackBarContext } = useSnackBarContext();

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

  useEffect(() => {
    if (statuses) {
      setStatus(
        () => statuses.filter((status, _) => status.uuid == statusId)[0]
      );
    }
  }, [statuses]);

  useEffect(() => {
    if (status) {
      setReplyForm((current) => ({
        ...current,
        status: status.id,
      }));
    }
  }, [status]);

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

  useEffect(() => {
    if (status) {
      GET({
        url: "/community/comments",
        params: { status_uuid: status.uuid },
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

  const { ref, width, height } = useResizeObserver();

  return (
    <div className="w-full" ref={ref}>
      {status ? (
        <>
          <LoginCard
            headerText={"Login now to join our Community"}
            subText={"Share your thoughts with our community"}
          />

          <div className={`fixed bg-white z-10`} style={{ width: width }}>
            <div className="border-b border-neutral-100 p-3 flex justify-between items-center">
              <div>
                <Link
                  to={"/community"}
                  aria-label="Like"
                  title="Like"
                  className="flex flex-row gap-1 items-center justify-center cursor-pointer hover:bg-gray-100 h-10 w-10 rounded-full"
                >
                  <ArrowBackOutlined />
                </Link>
              </div>
              {user && (
                <Button
                  text={"Reply"}
                  className={"bg-white  text-black border border-gray-300"}
                  hoverBackgroundColor={"bg-gray-100"}
                  textColor={"text-black"}
                />
              )}
            </div>
          </div>
          <div className="pt-15 relative">
            <div className="md:p-3 p-2">
              <div
                className="flex flex-row gap-2 flex-wrap items-center relative z-0 cursor-pointer"
                onClick={() => navigate(`/${status.user.username}`)}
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
              <div className="mt-3 text-base px-3">
                <p className="" style={{ whiteSpace: "pre-wrap" }}>
                  {status.comment}
                </p>
              </div>
              <div className="mt-5">
                <StatusInsightBar
                  likes={status.liked_by.length}
                  views={status.viewed_by.length}
                  replies={status.comments_count}
                  link={`${document.location.host}/community/${status.user.username}/status/${status.uuid}`}
                  content={status}
                  status_id={status.id}
                  content_type={"status"}
                />
              </div>
            </div>
            <section className="bg-white antialiased">
              {activeComment && (
                <CommentView
                  status={status}
                  commentId={activeComment.uuid}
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
                          style={{ paddingTop: "10px", ...styles }}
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
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default Status;
