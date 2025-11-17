import Box from "@mui/material/Box";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { History } from "lucide-react";
import * as React from "react";
import { useContext } from "react";
import { useInView } from 'react-intersection-observer';
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { AIChatContext } from "../../../contexts/ai/AIChatContext";
import { ChatAction } from "../../../src/reducer/reducer";
import { submitRequest } from "../../../utils/submitRequest";

export default function HistorySideBar({ menuItems }) {
  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });
  const [loading, setLoading] = React.useState(true)
  const [chats, setChats] = React.useState([])
  const chatData = useSelector((state) => state.chatreducer)
  const dispatch = useDispatch()
  const { ref, inView } = useInView()
  const Entries = 5
  const [offset, setOffset] = React.useState(Entries)


  const {
    // FetchRoomName,
    SendChatData,
    ws,
    connectWS,
    connectStatus,
  } = useContext(AIChatContext);

  React.useEffect(() => {
    setLoading(true);
    const res = submitRequest({
      url: "/ai/chats",
      method: "GET",
      params: { limit: 5, offset: 0 },
      onSuccess: (response) => {
        setChats(response.data);
        setLoading(false);
      },
    });
  }, []);




  const loadMoreEntries = () => {

    const result = []
    const res = submitRequest({
      url: "/ai/chats",
      method: "GET",
      params: { limit: Entries, offset: offset },
      onSuccess: (response) => {
        setChats(prev => [...prev, ...response.data])
        setOffset(offset => offset + Entries)
      },
    });
    // res.data.forEach((val, idx) => {
    //   console.log(val)
    //   if (val.questions.length > 0) {
    //     result.push(val)
    //   }
    // })


  }

  React.useEffect(() => {
    if (inView) {
      loadMoreEntries()
    }
  }, [inView])



  // React.useEffect(() => {
  //   connectWS();
  // }, []);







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
      padding={1}
    >
      <div>LOGO</div>

      {!loading
        ? chats.map((val, idx) => {
          return (
            <Link
              key={idx}
              to={`/c/${val.id}`}
              onClick={() =>
                dispatch(
                  ChatAction.SetQuestionData({ data: null, loading: false })
                )
              }
            >
              <p className="font-light text-sm">{val.title}</p>
            </Link>
          );
        })
        : ""}


      <div ref={ref}>

      </div>
    </Box>
  );

  return (
    <div className="">
      <React.Fragment key={"left"}>
        <div
          className="h-7 w-7 rounded-lg hover:bg-gray-100 flex xl:hidden items-center justify-center cursor-pointer"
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
