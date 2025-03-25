// import deleteUserData from "./deleteUserData"
import axios from "axios";
import toastMessage from "./toast";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT

const deleteRequest = async ({
  url,
  body = {},
  headersObj = { "Content-Type": "application/json" },
}) => {
  url = ENDPOINT + url;
  const headers = { ...headersObj };
  const res = await axios
    .delete(url, body, { withCredentials: true, headers: headers })
    .catch((e) => {
      toastMessage("error", e);
    });
  return res.data;
};

export default deleteRequest;
