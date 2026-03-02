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
    <section className=" px-4 sm:px-6 lg:px-8 pt-5  min-h-screen">
      <div className="mb-5">
        <div className="flex flex-col justify-between">
          <h2 className="text-2xl font-extrabold text-charcoal flex items-center">
            {/* <Sparkles className="text-primary text-green-600" size={22} /> */}
            Your Daily Discoveries
          </h2>
          <p className="text-slate-500">Inspired by your interests.</p>
        </div>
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
