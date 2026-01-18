import { Info, Send } from "lucide-react";
import { useModalContext } from "../../../contexts/ModalContext";
import { ENDPOINT } from "../../../utils/env";
import AdmissionForm from "../../parents/components/AdmissionForm";

export default function Hero({ branding, school }) {
  const { setModalStatus } = useModalContext();
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-24 bg-gray-100">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <p className="text-5xl md:text-7xl font-bold leading-tight">
            {branding.hero_heading?.slice(0, branding.hero_heading.length / 2)}<span className="text-[var(--primary)]">
              {branding.hero_heading?.slice(branding.hero_heading.length / 2)}
            </span>
          </p>

          <p className="text-lg text-gray-600 max-w-xl">
            {branding?.hero_sub_heading ||
              "Dedicated to academic excellence and holistic education."}
          </p>

          <div className="flex gap-4">
            <div className="p-8 bg-[var(--primary)]  rounded-3xl text-white dark:text-black">
              <h3 className="text-xl font-bold mb-3 flex gap-2">
                <Info /> How it works
              </h3>
              <p className="text-sm text-white  leading-relaxed">
                Click 'Request Admission' to share your child's basic profile
                and academic history with their registrar department.
              </p>
              <button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: <AdmissionForm school={school} />,
                    title: `Enroll`,
                  }))
                }
                className="cursor-pointer w-full mt-2 flex justify-center items-center gap-2 bg-white  text-[var(--primary)] py-4 rounded-xl font-bold hover:brightness-110 transition-all"
              >
                <Send /> <span>Request Admission</span>
              </button>
            </div>
          </div>
        </div>

        {branding?.hero_image && (
          <img
            src={ENDPOINT + branding.hero_image.file}
            alt=""
            className="rounded-3xl shadow-xl"
          />
        )}
      </div>
    </section>
  );
}
