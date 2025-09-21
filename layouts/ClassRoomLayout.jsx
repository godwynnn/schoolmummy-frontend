import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import {
  CreditCardOutlined,
  PersonOutline,
} from "@mui/icons-material";
import ClassRoomLayoutContainer from "../components/ClassRoomContainerContainer";
import { menuItems } from "../utils/menuItems";
import Header from "../components/Header";
import { SchoolProfilesContextProvider } from "../contexts/admin/SchoolProfilesContext";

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
