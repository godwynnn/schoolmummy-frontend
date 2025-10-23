import {
  PersonOutline
} from "@mui/icons-material";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import LayoutContainer from "../components/LayoutContainer";
import Header from "../components/student/Header";
import { useUserContext } from "../contexts/UserContext";
import { ReportsContextProvider } from "../contexts/student/ReportContext";
import { StudentProfileContextProvider } from "../contexts/student/StudentContext";
import { menuItems } from "../utils/menuItems";

function StudentLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user]);

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/student/profile" },
  ];
  return (
    <>
        <StudentProfileContextProvider>
        <ReportsContextProvider>
          <LayoutContainer
            menuItems={menuItems('student')}
            Header={Header}
            userAccountMenuItems={userAccountMenuItems}
          />
        </ReportsContextProvider>
        </StudentProfileContextProvider>
    </>
  );
}

export default StudentLayout;
