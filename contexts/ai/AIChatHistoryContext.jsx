import { createContext, useContext, useState } from "react";
import { GET } from "../../utils/request";

const AIChatHistoriesContext = createContext();
export const useAIChatHistoriesContext = () => useContext(AIChatHistoriesContext);



export const AIChatHistoriesContextProvider = ({ children }) => {
  const [aichathistories, setAIChatHistories] = useState(null);

  const getAIChatHistories = async () => {
    GET({ url: "/ai/chats" }).then((response) => {
      if (response.status == "success") {
        setAIChatHistories(() => response.aichathistories);
      }
    });
  };

  return (
    <AIChatHistoriesContext.Provider value={{ aichathistories, getAIChatHistories, setAIChatHistories }}>
      {children}
    </AIChatHistoriesContext.Provider>
  );
};
