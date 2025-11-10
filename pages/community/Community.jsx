import { InputBase } from "@mui/material";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useResizeObserver from "use-resize-observer";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { useUserContext } from "../../contexts/UserContext";
import { UseStatusesContext } from "../../contexts/community/StatusesContext";
import { ENDPOINT } from "../../utils/env";
import { GET, POST } from "../../utils/request";
import { styles } from "../../utils/styles";
import toastMessage from "../../utils/toast";
import StatusCard from "./components/StatusCard";
import StatusView from "./components/StatusView";

function Community() {
  const { user } = useUserContext();
  const { ref, width:statusViewWidth, height } = useResizeObserver();
  const [createStatusForm, setCreateStatusForm] = useState({
    comment: "",
    user: user?.user,
  });
  const { statuses, setStatuses } = UseStatusesContext();
  document.title = "Community - SchoolMummy";
  const { setSnackBarContext } = useSnackBarContext();
  const [activeStatus, setActiveStatus] = useState(null);
  useEffect(() => {
    GET({ url: "/community/all-status" })
      .then((response) => {
        if (response.status == "success") {
          if (response.statuses) {
            setStatuses(() => response.statuses);
          }
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  useEffect(() => {
    let emptyFields = 0;
    Object.entries(createStatusForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });
    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [createStatusForm]);

  useEffect(() => {
    if (user) {
      setCreateStatusForm((current) => ({
        ...current,
        user: user.user,
      }));
    }
  }, [user]);

  const { setIsLoading } = useLoadingContext();

  const submitCreateStatusForm = () => {
    setIsLoading(() => true);

    POST({
      url: "/community/status",
      body: createStatusForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setStatuses(() => response.statuses);

          setCreateStatusForm((current) => ({
            ...current,
            comment: "",
          }));
          toast.success("Status posted");
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      })
      .catch((response) => {
        toast.error(response.error || "An error occured");
        setIsLoading(() => false);
      });
  };

  return (
    <div className="relative lg:grid lg:grid-cols-2">
      <div className="">
        {user && (
          <>
            <div className="md:p-4 p-2 border-b border-neutral-200 pt-22">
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
                  <div className="border-b border-neutral-200">
                    <InputBase
                      style={{ paddingTop: "10px", ...styles }}
                      multiline
                      value={createStatusForm.comment}
                      onChange={(event) => {
                        setCreateStatusForm((current) => ({
                          ...current,
                          comment: event.target.value,
                        }));
                      }}
                      maxRows={10}
                      placeholder="Share Your Thoughts"
                      fullWidth
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end mt-3">
                <Button
                  text={"Post"}
                  type={"button"}
                  onClick={submitCreateStatusForm}
                  disabled={submitBtnDisabled}
                />
              </div>
            </div>
          </>
        )}
        {statuses != null ? (
          statuses.map((status) => (
            <StatusCard
              setActiveStatus={setActiveStatus}
              key={status.id}
              status={status}
            />
          ))
        ) : (
          <CircularLoading />
        )}
      </div>
      <div
        className="hidden border-l border-gray-200 lg:block relative"
        ref={ref}
      >
        <div
          className=" fixed right-0 overflow-auto h-[90%] flex justify-center"
          style={{ width: statusViewWidth }}
        >
          {activeStatus ? (
            <StatusView status={activeStatus} />
          ) : (
            <div className="flex items-center flex-col justify-center">

              <MessageCircle className="text-gray-200 place-self-center" size={50} />
              <p className="text-gray-300 text-sm">No comment. Select a status</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Community;
