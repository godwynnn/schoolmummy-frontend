import {
  PersonOutline
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import LayoutContainer from "../components/LayoutContainer";
import Header from "../components/teacher/Header";
import { useUserContext } from "../contexts/UserContext";
import { menuItems } from "../utils/menuItems";

function TeacherLayout({ title }) {
  const { user } = useUserContext();
  const navigate = useNavigate();
  // useEffect(() => {
  //   if (!user.is_teacher) {
  //     navigate("/auth/login");
  //     toastMessage("error", "You cannot access the requested page");
  //   }
  // }, [user]);



  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
  ];

  return (
    <>
      <LayoutContainer
        className={""}
        menuItems={menuItems('main')}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default TeacherLayout;
