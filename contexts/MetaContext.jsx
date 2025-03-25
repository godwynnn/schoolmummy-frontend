import { useContext, createContext, useState } from "react";

const MetaContext = createContext();
export const  UseMetaContext = () => useContext(MetaContext);
const MetaContextProvider = ({ children }) => {
  const [meta, setMeta] = useState({});
  return (
    <MetaContext.Provider
      value=
       {{ meta,
        setMeta,
      }}
    >
      {children}
    </MetaContext.Provider>
  );
};

export default MetaContextProvider;
