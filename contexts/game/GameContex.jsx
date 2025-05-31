import { useContext, createContext, useState, useEffect } from "react";

const GameContext = createContext();
export const  useGameContext = () => useContext(GameContext);
const GameContextProvider = ({ children }) => {
  const [game, setGame] = useState({audio:1,is_muted:false});

  // useEffect(()=>{
  //   if(Game > 20){
  //     setGame(()=>1)
  //   }
  // },[Game])
  
  return (
    <GameContext.Provider
      value=
        {{game,
        setGame,}}
    >
      {children}
    </GameContext.Provider>
  );
};

export default GameContextProvider;
