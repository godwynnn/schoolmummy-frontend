import {
  BookOpenTextIcon,
  Calendar,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import AdmissionForm from "./components/AdmissionForm";

function SchoolDetail() {
  const [school, setSchool] = useState([]);
  const { sid } = useParams();
  const [loading, setLoading] = useState(true);
  const { setModalStatus } = useModalContext();

  useEffect(() => {
    setLoading(true);
    submitRequest({
      url: `/academy/school/${sid}`,
      method: "GET",
      onSuccess: (res) => {
        setSchool(res.data);
        setLoading(false);
      },
    });
  }, []);

  return (
    <>
      <main className="max-w-7xl mx-auto px-6 py-8">
        {!loading ? (
          <>
            {/* <!-- Hero Section --> */}
            <div className="relative w-full h-[400px] rounded-3xl overflow-hidden mb-12 shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                data-alt="Modern high school building with glass facade and trees"
              ></div>
              <div className="absolute bottom-0 left-0 p-10 flex items-end gap-6 w-full">
                <div className="size-32 bg-white rounded-2xl p-2 shadow-xl shrink-0">
                  <div className="w-full h-full bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className=" text-sky-500 text-8xl">
                      <BookOpenTextIcon />
                    </span>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-sky-700 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">
                      Top Rated 2024
                    </span>
                    <div className="flex items-center text-yellow-400">
                      {/* <span className="material-symbols-outlined text-sm font-fill">star</span> */}
                      {/* <span className="text-white text-xs font-bold ml-1">4.9 (128 reviews)</span> */}
                    </div>
                  </div>
                  <h1 className="text-4xl font-extrabold text-sky-700 mb-2">
                    {school?.name}
                  </h1>
                  <p className="text-sky-500 max-w-2xl font-medium">
                    Empowering the next generation of digital pioneers through
                    STEM-focused education and creative problem solving.
                  </p>
                </div>
              </div>
            </div>
            {/* <!-- Layout Grid --> */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* <!-- Main Content (Left) --> */}
              <div className="lg:col-span-8 space-y-12">
                {/* <!-- Tabs --> */}
                <div className="flex border-b border-[#f0f4f4] dark:border-gray-800 gap-10">
                  <button className="pb-4 border-b-2 border-primary text-primary font-bold text-sm">
                    About Us
                  </button>
                  <button className="pb-4 border-b-2 border-transparent text-[#618989] hover:text-primary font-bold text-sm transition-colors">
                    Facilities
                  </button>
                  <button className="pb-4 border-b-2 border-transparent text-[#618989] hover:text-primary font-bold text-sm transition-colors">
                    Programs
                  </button>
                  <button className="pb-4 border-b-2 border-transparent text-[#618989] hover:text-primary font-bold text-sm transition-colors">
                    Admissions
                  </button>
                </div>
                {/* <!-- About Section --> */}
                <section>
                  <h2 className="text-2xl text-sky-700 font-bold mb-6 flex items-center gap-3">
                    <span className="material-symbols-outlined ">
                      <Info />
                    </span>
                    Our Philosophy
                  </h2>
                  <div className="prose dark:prose-invert max-w-none text-lg text-sky-500 leading-relaxed">
                    <p className="mb-4">
                      Founded in 2005, Algoridm Academy has been at the
                      forefront of modern education. We believe that learning
                      should be as dynamic as the world around us. Our
                      curriculum blends rigorous academic standards with
                      hands-on technical training, ensuring every student
                      graduates with both the knowledge and the practical skills
                      to excel in the 21st century.
                    </p>
                    <p>
                      Our campus serves as a living laboratory where students
                      explore robotics, digital arts, and sustainable sciences
                      in a supportive, inclusive environment. We focus on
                      critical thinking, emotional intelligence, and global
                      citizenship.
                    </p>
                  </div>
                </section>
                {/* <!-- Facilities Grid --> */}

                {/* <!-- Academic Programs --> */}

                {/* <!-- Location Map --> */}
                <div className="bg-white dark:bg-gray-800/30 rounded-3xl overflow-hidden border border-[#f0f4f4] dark:border-gray-800 shadow-sm">
                  <div
                    className="h-48 bg-gray-200 dark:bg-gray-700 bg-cover bg-center"
                    data-alt="Stylized map showing school location in urban area"
                    data-location="San Francisco"
                  ></div>
                  <div className="p-6">
                    <h3 className="font-bold mb-2 flex items-center text-sky-700 gap-2">
                      <span className="material-symbols-outlined  text-lg">
                        <MapPin />
                      </span>
                      {school?.location}
                    </h3>
                    <p className="text-sm text-[#618989] mb-4">
                      1200 Innovation Way, Tech Valley, CA 94043
                    </p>
                    <button className="w-full text-sky-500 py-3 rounded-xl border-2 border-sky-500 text-sm font-bold text-primary hover:bg-primary/10 transition-colors">
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>

              {/* <!-- Sidebar (Right) --> */}
              <aside className="lg:col-span-4 space-y-8">
                {/* <!-- Action Card --> */}
                <div className="p-8 bg-sky-700  rounded-3xl text-white dark:text-black">
                  <h3 className="text-xl font-bold mb-3 flex gap-2">
                    <Info /> How it works
                  </h3>
                  <p className="text-sm text-white  leading-relaxed">
                    Click 'Request Admission' to share your child's basic
                    profile and academic history with their registrar
                    department.
                  </p>
                  <button
                    onClick={() =>
                      setModalStatus(() => ({
                        isOpen: true,
                        content: <AdmissionForm school={school} />,
                        title: `Enroll`,
                      }))
                    }
                    className="cursor-pointer w-full mt-2 flex justify-center items-center gap-2 bg-white  text-sky-700 py-4 rounded-xl font-bold hover:brightness-110 transition-all"
                  >
                    <Send /> <span>Request Admission</span>
                  </button>
                </div>

                {/* <!-- Quick Stats --> */}
                <div className="bg-white p-8 rounded-3xl border border-sky-700">
                  <h3 className="text-lg font-bold mb-6">Quick Stats</h3>
                  <div className="grid grid-cols-2 gap-6">
                    {/* <div>
                                    <p className="text-xs text-[#618989] font-bold uppercase tracking-wider mb-1">Student Ratio</p>
                                    <p className="text-2xl font-extrabold text-primary">1 : 12</p>
                                </div> */}

                    <div>
                      <p className="text-xs text-[#618989] font-bold uppercase tracking-wider mb-1">
                        Est. Year
                      </p>
                      <p className="text-2xl font-extrabold text-sky-500">
                        2005
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#618989] font-bold uppercase tracking-wider mb-1">
                        Total Students
                      </p>
                      <p className="text-2xl font-extrabold text-sky-500">
                        850+
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#618989] font-bold uppercase tracking-wider mb-1">
                        Success Rate
                      </p>
                      <p className="text-2xl font-extrabold text-sky-500">
                        98%
                      </p>
                    </div>
                  </div>
                </div>

                {/* <!-- Contact Information --> */}
                <div className="p-6 bg-white dark:bg-gray-800/30 rounded-3xl border border-sky-500 dark:border-gray-800 shadow-sm">
                  <h3 className="font-bold mb-6 text-sky-700">
                    Contact Details
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-lg">
                          <Phone />
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-sky-500 font-medium">
                          Main Office
                        </p>
                        <p className="text-sm font-bold text-sky-700">
                          +1 (555) 000-1234
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-lg">
                          <Mail />
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-sky-500 font-medium">
                          Admissions
                        </p>
                        <p className="text-sm font-bold text-sky-700">
                          hello@algoridm.edu
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-lg">
                          <Calendar />
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-sky-500 font-medium">
                          Visiting Hours
                        </p>
                        <p className="text-sm font-bold text-sky-700">
                          Mon - Fri: 8:00 - 16:00
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </>
        ) : (
          <CircularLoading />
        )}
      </main>
    </>
  );
}

export default SchoolDetail;
