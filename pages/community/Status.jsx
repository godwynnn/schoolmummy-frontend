import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { UseStatusesContext } from "../../contexts/community/StatusesContext";
import CircularLoading from "../../components/CircularLoading";
import Button from "../../components/Button";
import { InputBase } from "@mui/material";
import { styles } from "../../utils/styles";
import { useUserContext } from "../../contexts/UserContext";
import useResizeObserver from "use-resize-observer";
import { ArrowBackOutlined, SearchOffOutlined } from "@mui/icons-material";
import StatusInsightBar from "../../components/community/StatusInsightBar";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import CommentCard from "../../components/community/CommentCard";
import CommentView from "../../components/community/CommentView";
import { ENDPOINT } from "../../utils/env";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import LoginCard from "../../components/LoginCard";
import CommentSection from "../../components/community/CommentSection";
import StatusBody from "../../components/community/StatusBody";
import NotFound from "../../components/NotFound";

function Status() {
  const [status, setStatus] = useState(null);
  const params = useParams();
  const statusId = params.id;
  const { statuses } = UseStatusesContext();
  const { user } = useUserContext();

  document.title = `${
    status ? status?.user.username + ' ' +  status?.comment.slice(0, 10) : "Status"
  } - SchoolMummy Community`;

  useEffect(() => {
    if (statuses?.length) {
      setStatus(
        () => statuses.filter((status, _) => status.id == statusId)[0]
      );
    }
  }, [statuses]);

  useEffect(() => {
    if (!status) {
      GET({ url: "/community/get-status", params: { id: statusId } })
        .then((response) => {
          if (response.status == "success") {
            setStatus(() => response.current_status);
          } else if (response.error) {
            toastMessage("error", response.error);
          }
        })
        .catch((error) => {
          toastMessage("error", error);
        });
    }
  }, [status]);

  const { ref, width, height } = useResizeObserver();

  return (
    <div className="w-full" ref={ref}>
      {status != null ? (
        status ? (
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
                {/* {user && (
                  <Button
                    text={"Reply"}
                    className={"bg-white  text-black border border-gray-300"}
                    hoverBackgroundColor={"bg-gray-100"}
                    textColor={"text-black"}
                  />
                )} */}
              </div>
            </div>
            <div className="pt-15 relative">
              <StatusBody status={status} />
              <CommentSection
                status={status}
              />
            </div>
          </>
        ) : (
         <NotFound />
        )
      ) : (
        <div className="pt-10">
          <CircularLoading />
        </div>
      )}
    </div>
  );
}

export default Status;
