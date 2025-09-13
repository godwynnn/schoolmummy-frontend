import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { useUserContext } from "../../contexts/UserContext";
import { ENDPOINT } from "../../utils/env";
import LinkButton from "../../components/LinkButton";
import Button from "../../components/Button";
import { Input, InputAdornment, InputBase } from "@mui/material";
import { styles } from "../../utils/styles";
import { SearchOutlined } from "@mui/icons-material";
import useResizeObserver from "use-resize-observer";
import { useEffect, useState } from "react";
import toastMessage from "../../utils/toast";
import { GET, POST } from "../../utils/request";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { UseStatusesContext } from "../../contexts/community/StatusesContext";
import CircularLoading from "../../components/CircularLoading";
import StatusCard from "../../components/community/StatusCard";
import { useSnackBarContext } from "../../contexts/SnackBarContext";

function Community() {
  const { user } = useUserContext();
  const { ref, width, height } = useResizeObserver();
  const [createStatusForm, setCreateStatusForm] = useState({
    comment: "",
    user: user?.user,
  });
  const { statuses, setStatuses } = UseStatusesContext();
  document.title = "Community - SchoolMummy";
  const { setSnackBarContext } = useSnackBarContext();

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
          setCreateStatusForm((current) => ({
            ...current,
            comment: "",
          }));
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Status posted",
          }));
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
    <div className="relative " ref={ref}>
      {user && (
        <>
          {/* <div
            className={`fixed bg-white z-10 md:hidden`}
            style={{ width: width }}
          >
            <div className="border-b border-neutral-200 p-3">
              <InputBase
                fullWidth
                style={{ padding: "5px", ...styles }}
                className="bg-blue-50 rounded-full"
                placeholder="Search Community"
                id="input-with-icon-adornment"
                startAdornment={
                  <InputAdornment position="start" className="ml-2">
                    <SearchOutlined />
                  </InputAdornment>
                }
              />
            </div>
          </div> */}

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
        statuses.map((status) => <StatusCard key={status.id} status={status} />)
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default Community;
