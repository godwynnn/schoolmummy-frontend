import React, { useRef } from "react";
import { TextInput, Button } from "flowbite-react";
import { Send as SendIcon, AttachFile as AttachFileIcon, Close as CloseIcon } from "@mui/icons-material";

const ChatInput = ({ newMessage, setNewMessage, sendMessage, file, setFile, chatUIWidth }) => {
  const fileRef = useRef(null);

  return (
    <div
      className="border-t bg-gray-500 p-3 flex flex-col gap-2 fixed bottom-0 shadow-lg"
      style={{ width: chatUIWidth }}
    >
      {file && (
        <div className="flex items-center gap-2 border rounded-lg p-2 bg-gray-50">
          {file.type.startsWith("image") ? (
            <img src={file.url} alt="preview" className="h-16 rounded" />
          ) : (
            <div className="text-sm">📎 {file.name}</div>
          )}
          <Button color="failure" size="xs" onClick={() => setFile(null)}>
            <CloseIcon fontSize="small" />
          </Button>
        </div>
      )}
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
        <Button color="white" size="sm" onClick={() => fileRef.current?.click()}>
          <AttachFileIcon fontSize="small" />
        </Button>
        <TextInput
          value={newMessage.text}
          onChange={(e) => setNewMessage((curr) => ({ ...curr, text: e.target.value }))}
          placeholder="Type a message…"
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey ? (e.preventDefault(), sendMessage()) : null}
          style={{ backgroundColor: "#D1D5DB" }}
          className="flex-1"
        />
        <Button onClick={sendMessage} color="white">
          <SendIcon fontSize="small" />
        </Button>
      </div>
    </div>
  );
};

export default ChatInput;
