import {
  Home,
  HomeOutlined,
  PersonOutline
} from "@mui/icons-material";
// import "react-toastify/dist/ReactToastify.css";
import Header from "../components/Header";
import LayoutContainer from "../components/LayoutContainer";
import { useUserContext } from "../contexts/UserContext";

function CommunityLayout({ title }) {
  const { user } = useUserContext();

  const MenuItems = [
    { title: "Home",icon1:Home, icon2: HomeOutlined, to: "/community" },
    // { title: "Timeline",icon1:Forum, icon2: ForumOutlined, to: "/community" },
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
  ];
  return (
    <>
      <LayoutContainer
        className={""}
        hideSideBar={user ? false : true}
        menuItems={MenuItems}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default CommunityLayout;
