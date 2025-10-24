import {
  BriefcaseIcon,
  UserPlusIcon
} from "@heroicons/react/24/outline";
import { CreditCard, PersonOutline } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import Header from "../components/Header";
import LayoutContainer from "../components/LayoutContainer";
import { usePlanContext } from "../contexts/PlanContext";
import { useUserContext } from "../contexts/UserContext";

function AdminJobLayout() {
  const { user } = useUserContext();
  const { plan, setPlan } = usePlanContext();
  const navigate = useNavigate();

  // useEffect(() => {
  //   if (!user.is_admin) {
  //     navigate("/");
  //     toastMessage("error", "You cannot access the requested page");
  //   }
  // }, [user]);

  // useEffect(() => {
  //   if (plan != null && !plan) {
  //     navigate("/upgrade");
  //   }
  // },[plan]);

  const menuItems = [
    { title: "My Jobs", icon: BriefcaseIcon, to: "/job/my" },
    { title: "Hire", icon: UserPlusIcon, to: "/job/hire" },
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
    { title: "Billing", icon: CreditCard, to: "/account/billing" },
  ];

  return (
    <>
      <LayoutContainer
        menuItems={menuItems}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default AdminJobLayout;
