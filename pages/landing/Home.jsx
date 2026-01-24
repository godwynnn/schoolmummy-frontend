import { Tooltip } from "@mui/material";
import { Info, PanelsRightBottomIcon } from "lucide-react";
import { useEffect, useState } from "react";
import CircularLoading from "../../components/CircularLoading";
import { useUserContext } from "../../contexts/UserContext";
import Dashboard from "../dashboard/Dashboard";
import FeaturesSection from "./components/FeaturesSection";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import PricingSection from "./components/PricingSection";
import WhoUsesSection from "./components/WhoUsesSection";

export default function Home() {
  document.title = "Welcome - SchoolMummy";
  const { user } = useUserContext();

  const [activeUI, setActiveUI] = useState("");

  useEffect(() => {
    if (user == null) return;
    setActiveUI(user ? "dashboard" : "home");
  }, [user]);

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
      <div className="fixed right-0 top-0 p-2 h-screen flex flex-col items-center justify-center z-50">
        <div className="rounded-full p-2 bg-black py-5  flex flex-col gap-2 ">
          <Tooltip title={"Dashboard"}>
            <PanelsRightBottomIcon
              onClick={() => setActiveUI(() => "dashboard")}
              className={`hover:cursor-pointer ${activeUI == "dashboard" ? "text-teal-400" : "text-gray-200"}`}
            />
          </Tooltip>
          <Tooltip title={"Info"}>
            <Info
              onClick={() => setActiveUI(() => "home")}
              className={`hover:cursor-pointer ${activeUI == "home" ? "text-teal-400" : "text-gray-200"}`}
            />
          </Tooltip>
        </div>
      </div>
      {user != null ? (
        <>
          {activeUI == "dashboard" && (
            <div>
              <Dashboard />
            </div>
          )}
          {activeUI == "home" && (
            <div>
              <Navbar />
              <main className="flex-grow">
                <HeroSection />
                <FeaturesSection />
                <WhoUsesSection />
                <PricingSection />
                {/* You can add Footer or any other section below */}
              </main>
            </div>
          )}
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}
