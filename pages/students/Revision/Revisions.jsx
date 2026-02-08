import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { formatDateTime } from "../../../utils/DateTimeFormat";
import { submitRequest } from "../../../utils/submitRequest";

function Revisions() {
  const [revisions, setRevisions] = useState([]);
  const [Loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    submitRequest({
      url: "/cbt/revision",
      method: "GET",
      onSuccess: (res) => {
        setRevisions(res?.data);
        setLoading(false);
      },
    });
  }, []);

  // console.log(revisions)
  return (
    <>
      {!Loading ? (
        <main className="flex flex-1 justify-center py-8">
          <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 px-6">
            {/* <!-- Header Section --> */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              {/* <button className="flex items-center justify-center gap-2 rounded-lg h-12 px-6 bg-primary text-[#0d1b1a] text-base font-bold transition-all hover:brightness-105 active:scale-95 shadow-sm">
                            <span className="material-symbols-outlined"><Plus/></span>
                            <span>Create New Revision</span>
                        </button> */}
            </div>
            {/* <!-- Search and Filters Bar --> */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1">
                <label className="flex flex-col min-w-40 h-12 w-full">
                  <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus-within:border-primary shadow-sm transition-colors">
                    <div className="text-gray-400 flex items-center justify-center pl-4">
                      <span className="material-symbols-outlined">
                        <Search />
                      </span>
                    </div>
                    <input
                      className="flex w-full min-w-0 flex-1 border-none bg-transparent focus:outline-0 focus:ring-0 text-[#0d1b1a] dark:text-white placeholder:text-gray-400 px-4 text-base font-normal"
                      placeholder="Search revision topics..."
                    />
                  </div>
                </label>
              </div>
            </div>
            {/* <!-- Revision Grid --> */}
            <div className="grid grid-cols-1 max-w-3xl w-full gap-6">
              {/* <!-- Card  --> */}
              {revisions?.map((revision, idx) => {
                return (
                  <div
                    key={revision?.id}
                    onClick={() =>
                      navigate(`/studentarea/revision/${revision?.id}`)
                    }
                    className="flex cursor-pointer hover:bg-gray-50 flex-col p-3 rounded-xl bg-white border border-gray-100  overflow-hidden transition-shadow group"
                  >
                    <div className="flex flex-col gap-4">
                      <div>
                        <h3 className="text-[#0d1b1a] dark:text-white text-lg font-normal">
                          {revision?.title}
                        </h3>

                        <div className="">
                          <span className=" text-gray-900 rounded-full p-1 px-2 text-[10px] bg-gray-100">
                            {formatDateTime(revision?.date_time_created)}
                          </span>
                        </div>
                      </div>

                      {/* <Button
                        className="w-full cursor-pointer h-10 "
                        text={"Continue Revision"}
                        onClick={() =>
                          navigate(`/studentarea/revision/${revision?.id}`)
                        }
                      /> */}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* <!-- Bottom CTA (Featured) --> */}

            {/* <div className="mt-12 p-4 @container">
              <div className="flex flex-col items-stretch justify-start rounded-xl @xl:flex-row @xl:items-start shadow-md bg-white border border-gray-300 overflow-hidden">
                <div
                  className="w-full @xl:w-1/3 bg-center bg-no-repeat aspect-video bg-cover"
                  data-alt="Student studying with a laptop and notebook"
                ></div>
                <div className="flex w-full grow flex-col items-stretch justify-center gap-3 p-6">
                  <div className="flex items-center gap-2">
                    <span className="bg-primary/20 text-[#0d1b1a] dark:text-primary text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                      Resume Recommended
                    </span>
                  </div>
                  <p className="text-[#0d1b1a] dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em]">
                    Continue: Mathematics Exam Prep
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-base">
                    You're almost there! Complete your remaining 25% to be exam
                    ready for next week.
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex-1">
                                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3">
                                            <div className="bg-primary h-3 rounded-full" ></div>
                                        </div>
                                    </div>
                    <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary text-[#0d1b1a] text-sm font-bold transition-transform active:scale-95 shadow-lg">
                      <span className="truncate">Resume Now</span>
                    </button>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </main>
      ) : (
        <CircularLoading />
      )}
    </>
  );
}

export default Revisions;
