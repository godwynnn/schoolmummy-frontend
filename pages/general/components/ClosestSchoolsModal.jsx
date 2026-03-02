import { Tooltip } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { Dot, LocateIcon, X } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CustomSelect from "../../../components/CustomSelect";
import { submitRequest } from "../../../utils/submitRequest";
import ClosestSchoolCard from "./ClosestSchoolCard";

export default function ClosestSchoolsModal() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [schools, setSchools] = useState([]);
  const [limit, setLimit] = useState(20);
  const [coords, setCoords] = useState(null);

  const fetchClosestSchools = () => {
    setSchools([]);

    submitRequest({
      url: "/base/closest-schools",
      method: "GET",
      setIsLoading: setLoading,
      params: { lat: coords.lat, lng: coords.lng, limit: limit },
      onSuccess: (res) => {
        setSchools(res?.schools || []);
      },
      onError: () => {
        toast.error("Failed to fetch closest schools");
      },
    });
  };

  useEffect(() => {
    if (!limit || !coords?.lng || !coords?.lat) return;
    fetchClosestSchools();
  }, [limit, coords]);

  const handleLocate = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported by this browser");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        toast.error("Location permission denied");
        setLoading(false);
      },
    );
  };

  const handleLimitChange = (value) => {
    setLimit(value);

    if (schools.length > 0 && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      });
    }
  };

  return (
    <>
      {/* Floating Button */}
      <Tooltip title={"Find closest schools"}>
        <button
          onClick={() => {
            setOpen(true);
            handleLocate();
          }}
          className="fixed cursor-pointer bottom-6 right-6 bg-sky-700 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-all"
        >
          <LocateIcon size={22} />
        </button>
      </Tooltip>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-100"
              onClick={() => setOpen(false)}
            />

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-100 flex items-center justify-center p-4"
            >
              <div className="bg-white z-100 rounded-2xl w-full max-[90%] h-[90vh] overflow-y-auto p-0 shadow-xl relative">
                <div
                  className={`flex items-center justify-center absolute bg-gray-200 bg-cover bg-no-repeat ${loading ? "opacity-30" : "opacity-10"} top-0 right-0 left-0 bottom-0`}
                  style={{ backgroundImage: `url(/images/map4.jpg)` }}
                >
                  {loading && <Dot className="animate-ping" size={200} />}
                </div>
                {/* Loading Ping */}
                {/* Header */}
                <div className="relative">
                  <div className="bg-white/70 px-6 py-3 pt-6">
                    <div className="flex justify-between items-center mb-6 relative z-1">
                      <h2 className="text-lg font-bold text-gray-800">
                        Closest Schools
                      </h2>
                      <button
                        className="cursor-pointer"
                        onClick={() => setOpen(false)}
                      >
                        <X />
                      </button>
                    </div>
                    {/* Dropdown */}
                    <div className="mb-4 sm:max-w-sm">
                      <CustomSelect
                        label="Number of schools"
                        value={limit}
                        options={[
                          { title: "20", value: 20 },
                          { title: "50", value: 50 },
                          { title: "100", value: 100 },
                        ]}
                        onChange={(v) => handleLimitChange(Number(v))}
                      />
                    </div>
                  </div>
                  <div className="px-6">
                    {/* Results */}
                    {!loading && schools.length === 0 && (
                      <div className="text-center text-gray-500 py-8">
                        No nearby schools found.
                      </div>
                    )}

                    {!loading && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
                        {schools.map((school) => (
                          <ClosestSchoolCard school={school} key={school.id} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
