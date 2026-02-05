import { useEffect, useMemo, useState } from "react";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";

import CircularLoading from "../../components/CircularLoading";
import CustomVerticalTab from "../../components/CustomVerticalTab";

import { DoorOpen, Globe, GraduationCap } from "lucide-react";
import { useUserContext } from "../../contexts/UserContext";
import RequestSchoolChildAccess from "../school/RequestSchoolChildAccess";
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
      label: "Overview",
      value: "overview",
      icon: Globe,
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
      label: "Your Kids",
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
          defaultTab={"overview"}
          title={"Parent Dashboard"}
        />
      ) : (
        <CircularLoading />
      )}
    </>
  );
}
