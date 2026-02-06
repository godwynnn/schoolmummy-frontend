import { useEffect, useMemo, useState } from "react";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";

import CircularLoading from "../../components/CircularLoading";
import CustomVerticalTab from "../../components/CustomVerticalTab";

import { GraduationCap, Home } from "lucide-react";
import { useUserContext } from "../../contexts/UserContext";
import ChildrenTab from "./components/ChildrenTab";
import Overview from "./components/Overview";

export default function ParentDashboard() {
  const [children, setChildren] = useState([]);
  const { setModalStatus } = useModalContext();
  const [loading, setLoading] = useState(true);
  const { user } = useUserContext();

  useEffect(() => {
    setLoading(true);
    submitRequest({
      url: "/parent/children",
      method: "GET",
      onSuccess: (res) => {
        setChildren(res?.data);
        setLoading(false);
      },
    });
  }, []);

  const tools = useMemo(() => [
    {
      label: "Dashboard",
      value: "overview",
      icon: Home,
      content: (
        <Overview
          setModalStatus={setModalStatus}
          children={children}
          setChildren={setChildren}
          user={user}
        />
      ),
    },

    {
      label: "My Children",
      value: "your_kids",
      icon: GraduationCap,
      content: (
        <ChildrenTab
          children={children}
          setModalStatus={setModalStatus}
          setChildren={setChildren}
        />
      ),
    },
    // {
    //   label: "Request Access",
    //   value: "Request_access",
    //   icon: DoorOpen,
    //   content: <RequestSchoolChildAccess children={children} />,
    // },
  ]);

  return (
    <>
      {!loading ? (
        <CustomVerticalTab
          tools={tools}
          defaultTab={"dashboard"}
          title={"Parent Console"}
        />
      ) : (
        <CircularLoading />
      )}
    </>
  );
}
