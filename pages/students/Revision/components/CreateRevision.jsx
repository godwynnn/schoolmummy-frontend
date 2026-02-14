import { Button } from "flowbite-react";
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
        <div className="flex items-center gap-2 relative w-full">
          <input
            className="flex-1 rounded-full shadow-sm border bg-white border-gray-200 pr-10 h-14 p-3 outline-0 focus:border-1 focus:border-gray-500"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="What do you want to know?"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
          />
          {/* SEND */}
          <Button
            disabled={Loading}
            onClick={handleSubmit}
            color="light"
            style={{ border: "none" }}
            className="!p-2 px-5 py-5 h-10 absolute right-3 w-10 rounded-full hover:bg-gray-50 bg-gray-100   cursor-pointer"
          >
            <Send size={20} className="" />
          </Button>
        </div>
      </form>
    </>
  );
}

export default CreateRevision;
