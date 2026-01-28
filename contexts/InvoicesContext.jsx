import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../utils/request";
import toastMessage from "../utils/toast";
import { useUserContext } from "./UserContext";

const InvoicesContext = createContext();
export const UseInvoicesContext = () => useContext(InvoicesContext);
export const InvoicesContextProvider = ({ children }) => {
  const [invoices, setInvoices] = useState(false);
  const { user } = useUserContext();
  const getInvoices = () => {
    GET({ url: "/account/invoices" })
      .then((response) => {
        if (response.status == "success") {
          if (response.invoices) {
            setInvoices(() => response.invoices);
          }
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
    // }
  };

  useEffect(() => {
    if (user) {
      getInvoices();
    }
  }, [user]);

  return (
    <InvoicesContext.Provider value={{ invoices, setInvoices, getInvoices }}>
      {children}
    </InvoicesContext.Provider>
  );
};
