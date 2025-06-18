import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import CommunityLayout from "./CommunityLayout";
import { StatusesContextProvider } from "../contexts/community/StatusesContext";

function CommunityLayoutWrapper() {
  return (
    <>
      <StatusesContextProvider>
        <CommunityLayout />
      </StatusesContextProvider>
    </>
  );
}

export default CommunityLayoutWrapper;
