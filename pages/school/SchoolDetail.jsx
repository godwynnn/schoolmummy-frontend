import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import About from "./components/About";
import Facilities from "./components/Facilities";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";

export default function SchoolDetail() {
  const [school, setSchool] = useState(null);
  const [branding, setBranding] = useState([]);
  const { sid } = useParams();
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();

  useEffect(() => {
    submitRequest({
      url: `/academy/school`,
      method: "GET",
      params: { school_id: sid },
      setIsLoading,
      onSuccess: (res) => {
        if (res.status == "success") {
          setSchool(res.data);
        } else setSchool(false);
      },
      onError: (res) => {
        setSchool(false);
      },
    });
  }, []);
  const primary = school?.branding?.primary_color || "#22c55e";
  const secondary = school?.branding?.secondary_color || "#0f172a";

  useEffect(() => {
    document.documentElement.style.setProperty("--primary", primary);
    document.documentElement.style.setProperty("--secondary", secondary);
  }, [primary, secondary]);

  document.title = `${school?.name || "School"} - SchoolMummy`
  
  return school != null ? (
    <div className="flex items-center justify-center">
      <div className="w-full">

      {school ? (
        <>
          <Navigation school={school} branding={school.branding} />
          <main>
            <Hero branding={school.branding} school={school} />
            <About branding={school.branding} school={school} />
            <Facilities facilities={school.branding?.facilities || []} />
            <Gallery gallery={school.branding?.gallery || []} />
            {/* <CTA /> */}
          </main>
          <Footer school={school} branding={school.branding} />
        </>
      ) : (
        <NotFound />
      )}
      </div>
    </div>
  ) : (
    <CircularLoading />
  );
}
