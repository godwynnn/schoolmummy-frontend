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
    <section className="px-4 md:px-10 pt-5  min-h-screen">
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
      {/* ── Floating Filter Button ── */}
      <button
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
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:bg-indigo-700 dark:hover:bg-indigo-600"
        aria-label="Open filters"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6V4m0 2v.01M12 18v2m0-2v-.01M12 12v.01M5 12H3m2 0h.01M21 12h-2m.01 0H21M6 18l1.41-1.42M18 6l-1.41 1.41M6 6l1.41 1.41M18 18l-1.41-1.41"
          />
        </svg>
        {/* Alternative: use lucide-react Filter icon */}
        {/* <Filter size={24} /> */}
      </button>
    </section>
  );
}
