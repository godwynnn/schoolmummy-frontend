import { createContext, useContext, useState } from "react";

const PageLoadingContext = createContext();
export const  usePageLoadingContext = () => useContext(PageLoadingContext);
const PageLoadingContextProvider = ({ children }) => {
  const [pageLoading, setPageLoading] = useState(false);
  return (
    <PageLoadingContext.Provider
      value=
        {{pageLoading,
        setPageLoading,}}
      
    >
      {children}
    </PageLoadingContext.Provider>
  );
};

export default PageLoadingContextProvider;
