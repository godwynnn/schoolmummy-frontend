import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import AccountLayout from "./AccountLayout";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";

function AccountLayoutWrapper() {
  return (
    <>
      <InvoicesContextProvider>
        <AccountLayout></AccountLayout>
      </InvoicesContextProvider>
    </>
  );
}

export default AccountLayoutWrapper;
