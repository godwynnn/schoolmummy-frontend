import { Button, TextInput } from "flowbite-react";
import { Send } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";

function CreateRevision({ quota, getRevisions }) {
  const [prompt, setPrompt] = useState("");
  const [Loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setModalStatus } = useModalContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/cbt/revision",
      data: { question: prompt },
      setIsLoading: setLoading,
      method: "POST",
      onSuccess: (res) => {
        // console.log(res)
        navigate(`/studentarea/revision/${res?.data?.id}`);
        setModalStatus({ isOpen: false });
      },
    });
  };

  return (
    <>
      <form
        className="space-y-4 flex items-center justify-center"
        onSubmit={handleSubmit}
      >
        <div className="rounded-full shadow-sm border bg-white border-gray-200 gap-2 p-2 w-full">
          <div className="flex items-center gap-2">
            <TextInput
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              style={{
                border: "none",
                borderRadius: "50px",
                backgroundColor: "transparent",
                fontWeight: "normal",
              }}
              placeholder="What do you want to know?"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              className="flex-1 "
            />
            {/* SEND */}
            <Button
              disabled={Loading}
              onClick={handleSubmit}
              color="light"
              style={{ border: "none" }}
              className="!p-2 px-5 py-5 h-10 w-10 rounded-full hover:bg-sky-600 hover:text-white text-sky-600 cursor-pointer"
            >
              <Send size={20} className="" />
            </Button>
          </div>
        </div>
      </form>
    </>
  );
}

export default CreateRevision;
