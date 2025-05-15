import POST from "./post";
import deleteUserData from "./deleteUserData";
import { router } from "expo-router";
import toastMessage from "./toast";
import { logout } from "./auth";

const logOutUser = async (user, setUser) => {
  logout()
    .then((response) => {
      if (response) {
        setUser(() => false);
        localStorage.clear();
      }
    })
    .catch((error) => {
      toastMessage("error", "Log out failed");
    });
};

export default logOutUser;
