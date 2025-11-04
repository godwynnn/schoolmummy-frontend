import { Briefcase, BriefcaseBusiness, Clipboard, List, User } from "lucide-react";
import "react-toastify/dist/ReactToastify.css";
import Header from "../components/Header";
import LayoutContainer from "../components/LayoutContainer";
import { useUserContext } from "../contexts/UserContext";

function JobLayout({ title }) {
  const { user } = useUserContext();

  const menuItems = [
    { title: "Market", icon: List, to: "/job/market" },
    { title: "Applications", icon:Clipboard , to: "/job/me" },
    { title: "My Jobs", icon: Briefcase, to: "/job/my" },
    { title: "Hire", icon: BriefcaseBusiness , to: "/job/hire" },
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: User, to: "/account/profile" },
  ];
  return (
    <>
      <LayoutContainer
        className={""}
        hideSideBar={user ? false : true}
        menuItems={
          menuItems
        }
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default JobLayout;
