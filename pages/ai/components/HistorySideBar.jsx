import Box from "@mui/material/Box";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { History } from "lucide-react";
import * as React from "react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AIChatContext } from "../../../contexts/ai/AIChatContext";
import { submitRequest } from "../../../utils/submitRequest";
import { useParams } from 'react-router-dom';



export default function HistorySideBar({ menuItems }) {
  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });
  const { id } = useParams();
  const [chats, setChats] = React.useState([])
  const { FetchRoomName, setRoomName, roomName,
      startChatting,chatMessage,setStartChatting,ws,setChatHistory,connectWS } = useContext(AIChatContext)

  React.useEffect(() => {
    const res = submitRequest({
      url: '/ai/chats',
      method: 'GET',
      onSuccess: (response) => {
        setChats(response.data)
      }
    })
  }, [])


  //  React.useEffect(()=>{
  //   // setChatHistory(true);
  //    connectWS(id);

  // },[id])




  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event &&
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const list = (anchor, chats) => (
    <Box
      sx={{ width: anchor === "top" || anchor === "bottom" ? "auto" : 250 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <div>LOGO</div>
      {chats.map((val,idx) => {
        return (
          <Link key={idx}  to={`/c/${val.id}`}>
            <p>{val.chats[0].prompt}</p>
          </Link>
        )
      })}

    </Box>
  );

  return (
    <div className="">
      <React.Fragment key={"left"}>
        <div
          className="h-7 w-7 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer"
          onClick={toggleDrawer("right", true)}
        >
          <History color="black" size={20} />
        </div>
        <SwipeableDrawer
          anchor={"right"}
          open={state["right"]}
          onClose={toggleDrawer("right", false)}
          onOpen={toggleDrawer("right", true)}
          className=""
        >
          {list("left", chats)}
        </SwipeableDrawer>
      </React.Fragment>
    </div>
  );
}
