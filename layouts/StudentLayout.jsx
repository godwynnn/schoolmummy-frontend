import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import { SchoolsContextProvider } from "../contexts/student/SchoolsContext";
import Header from "../components/student/Header";
import {
  ComputerDesktopIcon,
  HomeIcon,
  TableCellsIcon,
} from "@heroicons/react/24/outline";
import { ResultsContextProvider } from "../contexts/student/ResultsContext";
import LayoutContainer from "../components/LayoutContainer";

function StudentLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user]);
  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/student/dashboard" },
    { title: "Results", icon: TableCellsIcon, to: "/student/results" },
    { title: "CBT", icon: ComputerDesktopIcon, to: "/student/comingsoon" },
    { title: "E-Class", icon: HomeIcon, to: "/student/comingsoon" },
  ];
  return (
    <>
      <SchoolsContextProvider>
        <ResultsContextProvider>

        <LayoutContainer menuItems={menuItems} Header={Header} />

    
        </ResultsContextProvider>
      </SchoolsContextProvider>
    </>
  );
}

export default StudentLayout;
