import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate,useLocation } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { submitRequest } from "../../../utils/submitRequest";
import { useInView } from 'react-intersection-observer'
import { MessageCirclePlusIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { ChatAction } from "../../../src/reducer/reducer";
import { AIChatContext } from "../../../contexts/ai/AIChatContext";
import { useContext } from "react";

export default function ChatHistory() {
  
  const dispatch = useDispatch();
  const chatData = useSelector((state) => state.chatreducer);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { ref, inView } = useInView()
  const Entries = 5
  const [offset, setOffset] = useState(Entries)
  const location = useLocation();
  const { state } = location; // Destructure the state object
  const {
    // FetchRoomName,
    SendChatData,
    ws,
    connectWS,
    connectStatus,
    chats, setChats
  } = useContext(AIChatContext);


  // console.log(state)

   useEffect(() => {
      setLoading(true);
      const res = submitRequest({
        url: "/ai/chats",
        method: "GET",
        params: { limit: 10, offset: 0 },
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

  useEffect(() => {
    if (inView) {
      loadMoreEntries()
    }
  }, [inView])


  return (
    <div className="relative justify-center w-full p-1 pl-2">
      <div className=" fixed w-[20%] top-[12%] " >
              <Link to={'/'} className="w-[80%] cursor-pointer rounded-xl p-2 flex gap-1 items-center bg-gray-200 hover:text-white hover:bg-gray-500">
                <MessageCirclePlusIcon size={20}/>  New Chat
                </Link>

      </div>
  {chats != null ? (
    chats.length ? (
      <div className="flex flex-col relative overflow-y-auto hide-scrollbar h-[500px] w-[200px] direction-rtl">
        <div className="direction-ltr w-full">
          {chats.map((val, idx) => (
            <div
              className="hover:bg-gray-200 rounded-xl p-2 cursor-pointer w-[100%]"
              key={idx}
              onClick={() => {
                navigate(`/c/${val.id}`);
                dispatch(
                  ChatAction.SetQuestionData({ data: null, loading: false })
                );
              }}
            >
              <p  className="truncate  overflow-hidden text-ellipsis whitespace-nowrap w-[100%] text-sm">
                {val.title}
              </p>
            </div>
          ))}

          <div ref={ref}></div>
        </div>
      </div>
    ) : (
      <p>No chat history</p>
    )
  ) : (
    <CircularLoading />
  )}
</div>

  );
}
