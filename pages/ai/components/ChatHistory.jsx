import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { submitRequest } from "../../../utils/submitRequest";

export default function ChatHistory() {
  const [chats, setChats] = useState(null);
  const dispatch = useDispatch();
  const chatData = useSelector((state) => state.chatreducer);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    setLoading(true);
    const res = submitRequest({
      url: "/ai/chats",
      method: "GET",
      onSuccess: (response) => {
        setChats(response.data);
        setLoading(false);
      },
    });
  }, []);
  return (
    <div className="flex flex-col items-center justify-center p-1">
      {chats != null ? (
        chats.length ? (
          <div className="flex flex-col">
            {chats.map((val, idx) => (
              <div
                className="hover:bg-gray-200 rounded-xl p-2 cursor-pointer relative"
                key={idx}
                // to={`/c/${val.id}`}
                onClick={() => {
                  navigate(`/c/${val.id}`);
                  dispatch(
                    ChatAction.SetQuestionData({ data: null, loading: false })
                  );
                }}
              >
                <p className="truncate overflow-hidden text-ellipsis whitespace-nowrap w-[90%] text-sm">
                  {val.title}
                </p>
              </div>
            ))}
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
