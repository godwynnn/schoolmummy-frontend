import { Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import { useModalContext } from "../../../contexts/ModalContext";
import { formatDateTime } from "../../../utils/DateTimeFormat";
import { submitRequest } from "../../../utils/submitRequest";
import CreateRevision from "./components/CreateRevision";
import { useStudentRevisionContext } from "../../../contexts/student/StudentRevisionContext";
import RevisionCard from "./components/RevisionCard";
import UpgradeWrapper from "../../../components/UpgradeWrapper";
import { usePlanContext } from "../../../contexts/PlanContext";

function Revisions() {
  const { setModalStatus } = useModalContext();
   const { plan } = usePlanContext();
  // const [revisions, setRevisions] = useState([]);
  // const [Loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { revisions, quota, setRevisions, getRevisions,Loading } = useStudentRevisionContext();

  
  // console.log(quota,plan)
  return (
    <>
      {!Loading && (revisions != null && quota != null)? (
        <main className="flex flex-1 justify-center py-8">
          <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 px-6 md:px-10">
            {/* <!-- Header Section --> */}
          
          <>
            {quota && (
              <div className="mb-10">
                <UpgradeWrapper
                  defaultPlan={plan}
                  used={quota.today}
                  max={quota.today >= 10}
                  text={"Your daily quota is exhausted. Will reset tomorrow."}
                  limits={[
                    { plan: "free", limit: 1 },
                    { plan: "studentlite", limit: 5 },
                    { plan: "family", limit: 5 },
                    { plan: "businessgo", limit: 5 },
                    { plan: "businessplus", limit: 5 },
                    { plan: "premium", limit: 5 },
                  ]}
                  element={
                    <div className="flex justify-end">
                      <Button
                        onClick={() =>
                          setModalStatus(() => ({
                            isOpen: true,
                            content: (
                              <CreateRevision getRevisions={getRevisions} quota={quota} />
                            ),
                            title: "New Revision",
                          }))
                        }
                        Icon={Plus}
                        text={"Ask a question"}
                      />
                    </div>
                  }
                />
              </div>
            )}


            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h1 className="text-[#0d1b1a] dark:text-white text-2xl font-black leading-tight tracking-[-0.033em]">
                  My Revisions
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  Track and manage your learning progress
                </p>
              </div>
              {/* <Button
                text={"Ask a question"}
                Icon={Plus}
                onClick={() => {
                  setModalStatus({
                    isOpen: true,
                    content: <CreateRevision />,
                    title: "New Revision",
                  });
                }}
              /> */}
           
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* <!-- Card  --> */}
              {revisions?.map((revision, idx) => {
                return (
                  <RevisionCard revision={revision}/>
                );
              })}
            </div>
            

            </>
          
            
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
