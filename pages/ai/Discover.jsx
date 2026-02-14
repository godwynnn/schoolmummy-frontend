import { Tooltip } from "@mui/material";
import { SlidersHorizontal, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import Discoveries from "./components/Discoveries";
import SelectInterests from "./components/SelectInterests";

export default function Discover() {
  const [isLoading, setIsLoading] = useState(true);
  const [userInterest, setUserInterest] = useState(null);
  document.title = "Discover - SchoolMummy";
  useEffect(() => {
    fetchUserInterests();
  }, []);

  const fetchUserInterests = () => {
    submitRequest({
      url: "/ai/interests",
      method: "GET",
      onSuccess: (response) => {
        if (response.status === "success") {
          setUserInterest(response.data);
        }
        setIsLoading(false);
      },
      onError: () => {
        toast.error("Failed to load user interests");
        setIsLoading(false);
      },
    });
  };

  const { setModalStatus } = useModalContext();

  if (isLoading) return <CircularLoading />;

  const shouldShowSelectInterests =
    !userInterest ||
    (!userInterest.is_skipped &&
      (!userInterest.interests || userInterest.interests.length === 0));

  return (
    <section className="p-2">
      <div className="mb-10">
        <div className="flex justify-between gap-2">
          <h2 className="text-2xl font-extrabold text-charcoal flex items-center gap-3">
            <Sparkles className="text-primary text-green-600" size={22} />
            Discover
          </h2>

          <span
            onClick={() => {
              setModalStatus({
                isOpen: true,
                title: "Adjust Your Interests",
                content: (
                  <SelectInterests
                    onCompleted={fetchUserInterests}
                    setModalStatus={setModalStatus}
                  />
                ),
              });
            }}
            className="hover:bg-gray-100 cursor-pointer h-10  flex items-center justify-center p-0 w-10 rounded-full"
          >
            <Tooltip title="Adjust your interests">
              <SlidersHorizontal
                className="text-gray-700"
                size={25}
                strokeWidth={1.5}
              />
            </Tooltip>
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Personalized lessons based on your interests.
        </p>
      </div>
      {shouldShowSelectInterests ? (
        <SelectInterests onCompleted={fetchUserInterests} />
      ) : (
        <Discoveries
          fetchUserInterests={fetchUserInterests}
          userInterest={userInterest}
        />
      )}
    </section>
  );
}
