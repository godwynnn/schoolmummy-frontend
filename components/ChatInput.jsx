import { Button, TextInput } from "flowbite-react";
import { Paperclip, Send, X } from "lucide-react";
import { useRef } from "react";

const ChatInput = ({
  newMessage,
  setNewMessage,
  sendMessage,
  file,
  setFile,
  chatUIWidth,
}) => {
  const fileRef = useRef(null);

  return (
    <div
      className="bg-white p-2 flex flex-col gap-2 fixed bottom-0 shadow-md border-t border-gray-200"
      style={{ width: chatUIWidth }}
    >
      {/* FILE PREVIEW */}
      {file && (
        <div className="flex items-center gap-2 border rounded-lg p-2 bg-gray-100">
          {file.type.startsWith("image") ? (
            <img src={file.url} alt="preview" className="h-16 rounded" />
          ) : (
            <div className="text-sm text-gray-700 flex items-center gap-1">
              <Paperclip size={15} /> {file.name}
            </div>
          )}
          <Button
            color="failure"
            size="xs"
            onClick={() => setFile(null)}
            className="!p-1"
          >
            <X size={15} />
          </Button>
        </div>
      )}

      {/* INPUT + SEND */}
      <div className="flex items-center gap-2">
        <input
          type="file"
          ref={fileRef}
          className="hidden"
          accept=".png,.jpg,.jpeg,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              setFile({ name: f.name, type: f.type, url: URL.createObjectURL(f) });
              setNewMessage((curr) => ({ ...curr, file: f }));
            }
          }}
        />

        {/* ATTACH FILE */}
        <Button
          color="light"
          
          style={{border:'none'}}
          onClick={() => fileRef.current?.click()}
          className="!p-2 px-5 py-5 h-10 w-10 rounded-full cursor-pointer"
        >
          <Paperclip size={15} className="text-gray-600" />
        </Button>

        {/* TEXT INPUT */}
        <TextInput
          value={newMessage.text}
          onChange={(e) =>
            setNewMessage((curr) => ({ ...curr, text: e.target.value }))
          }
          
          style={{border:'none', borderRadius:'50px',backgroundColor:'transparent', fontWeight:'normal'}}
          placeholder="Type a message…"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          className="flex-1 text-gray-800"
        />

        {/* SEND */}
        <Button
          onClick={sendMessage}
          color="light"
                    style={{border:'none'}}
          className="!p-2 px-5 py-5 h-10 w-10 rounded-full hover:bg-teal-600 hover:text-white text-teal-600 cursor-pointer"
        >
          <Send size={20} className="" />
        </Button>
      </div>
    </div>
  );
};

export default ChatInput;
