import React, { createContext, useContext, useState, useEffect } from "react";
import { GET } from "../utils/request";

const InvoicesContext = createContext();
export const UseInvoicesContext = () => useContext(InvoicesContext);
export const InvoicesContextProvider = ({ children }) => {
  const [invoices, setInvoices] = useState(false);

  useEffect(() => {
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
    // }
  }, []);

  return (
    <InvoicesContext.Provider value={{ invoices, setInvoices }}>
      {children}
    </InvoicesContext.Provider>
  );
};
