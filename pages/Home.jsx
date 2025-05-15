import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserContext } from "../contexts/UserContext";
import SideNav from "../components/student/Sidenav";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT

function Home() {

    document.title = "Dashboard - School Mummy";
    return (
        <>
        </>
    );
}

export default Home;
