import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import { INTEREST_CATALOG } from "../../../utils/interests";
import { submitRequest } from "../../../utils/submitRequest";

export default function SelectInterests({ onCompleted, setModalStatus }) {
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);

  // Preload existing interests
  useEffect(() => {
    submitRequest({
      url: "/ai/interests",
      method: "GET",
      setIsLoading: setLoading,
      onSuccess: (res) => {
        if (res.status === "success" && res.data) {
          setSelected(res.data.interests || []);
        }
      },
      onError: () => {
        toast.error("Failed to load interests");
        setLoading(false);
      },
    });
  }, []);

  if (loading) {
    return <CircularLoading />;
  }

  const toggleInterest = (key) => {
    if (selected.includes(key)) {
      setSelected((prev) => prev.filter((i) => i !== key));
    } else {
      setSelected((prev) => [...prev, key]);
    }
  };

  const handleSubmit = (skipped) => {
    if (selected.length < 3 && !skipped) {
      toast.error("Select at least 3 interests");
      return;
    }

    submitRequest({
      url: "/ai/interests",
      method: "POST",
      data: { interests: selected, is_skipped: skipped },
      onSuccess: () => {
        toast.success("Interests saved!");
        if (onCompleted) onCompleted();
        setModalStatus && setModalStatus(false);
      },
      onError: () => {
        toast.error("Failed to save interests");
      },
    });
  };

  return (
    <main className="flex-grow max-w-4xl mx-auto w-full">
      <header className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
          What are you interested in?
        </h1>
        <p className="text-slate-500 max-w-lg mx-auto">
          Select at least 3 interests to personalize your learning experience.
        </p>
      </header>

      {/* Interest Pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {Object.entries(INTEREST_CATALOG).map(([key, value]) => {
          const isActive = selected.includes(key);

          return (
            <div
              key={key}
              onClick={() => toggleInterest(key)}
              className={`cursor-pointer px-2 py-1 rounded-full text-[11px] font-semibold border transition-all flex items-center gap-2 ${
                isActive
                  ? "bg-gray-700 text-white border-gray-700"
                  : "bg-transparent text-gray-600 border-gray-600 hover:bg-indigo-100"
              }`}
            >
              {value.label}
              {isActive && <Check className="w-4 h-4" />}
            </div>
          );
        })}
      </div>

      <div className="text-center flex items-center justify-center gap-2">
        {!selected.length && (
          <Button
            variant="ghost"
            text={"Skip for now"}
            onClick={() => handleSubmit(true)}
          />
        )}
        <Button
          disabled={loading || selected.length < 3}
          text={"I'm done"}
          onClick={handleSubmit}
        />
      </div>
    </main>
  );
}
