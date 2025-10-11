import {
  PersonOutline
} from "@mui/icons-material";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import ClassRoomLayoutContainer from "../components/ClassRoomLayoutContainer";
import Header from "../components/student/Header";
import { useUserContext } from "../contexts/UserContext";
import { ReportsContextProvider } from "../contexts/student/ReportContext";
import { SchoolProfilesContextProvider } from "../contexts/student/SchoolsContext";
import { StudentProfileContextProvider } from "../contexts/student/StudentContext";
import { menuItems } from "../utils/menuItems";

function StudentClassroomLayout() {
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
      <SchoolProfilesContextProvider>
        <ReportsContextProvider>
          <StudentProfileContextProvider>
          <ClassRoomLayoutContainer
            menuItems={menuItems('student')}
            Header={Header}
            userAccountMenuItems={userAccountMenuItems}
          />
          </StudentProfileContextProvider>
        </ReportsContextProvider>
      </SchoolProfilesContextProvider>
    </>
  );
}

export default StudentClassroomLayout;
