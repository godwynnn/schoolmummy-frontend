import useResizeObserver from "use-resize-observer";
import ChatContainer from "./ChatContainer";

export default function ClassroomContainer({ classroom }) {
  const { ref: classRoomUI, width: classRoomUIWidth } = useResizeObserver();

  return (
    <div className="h-screen flex flex-col overflow-hidden" ref={classRoomUI}>
      <div>
        <ChatContainer classroom={classroom} />
      </div>
    </div>
  );
}
