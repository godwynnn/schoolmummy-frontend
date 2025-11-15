import {
    CreditCardOutlined,
    PersonOutline,
} from "@mui/icons-material";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import ClassRoomLayoutContainer from "../components/ClassRoomLayoutContainer";
import Header from "../components/Header";
import { SchoolProfilesContextProvider } from "../contexts/business/school//SchoolProfilesContext";
import { useUserContext } from "../contexts/UserContext";
import { menuItems } from "../utils/menuItems";

function ClassroomLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user]);

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
    { title: "Billing", icon: CreditCardOutlined, to: "/account/billing" },
  ];
  return (
    <SchoolProfilesContextProvider>
      <ClassRoomLayoutContainer
        menuItems={menuItems("main")}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </SchoolProfilesContextProvider>
  );
}

export default ClassroomLayout;
