import { useEffect, useMemo, useState } from "react";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";

import CircularLoading from "../../components/CircularLoading";
import CustomVerticalTab from "../../components/CustomVerticalTab";

import { Briefcase, Home, Users2 } from "lucide-react";
import { useUserContext } from "../../contexts/UserContext";
import ChildrenTab from "./components/ChildrenTab";
import Dashboard from "./components/Dashboard";
import Contracts from "./components/Contracts";

export default function ParentMain() {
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
      value: "dashboard",
      icon: Home,
      content: (
        <Dashboard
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
      icon: Users2,
      content: (
        <ChildrenTab
          children={children}
          setModalStatus={setModalStatus}
          setChildren={setChildren}
        />
      ),
    },

    {
      label: "Contracts",
      value: "contracts",
      icon: Briefcase,
      content: <Contracts/>,
    },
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
