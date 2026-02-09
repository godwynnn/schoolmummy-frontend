import { Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import PageHeading from "../../../components/PageHeading";
import UpgradeWrapper from "../../../components/UpgradeWrapper";
import { useModalContext } from "../../../contexts/ModalContext";
import { usePlanContext } from "../../../contexts/PlanContext";
import { useStudentRevisionContext } from "../../../contexts/student/StudentRevisionContext";
import CreateRevision from "./components/CreateRevision";
import RevisionCard from "./components/RevisionCard";

function Revisions() {
  const { setModalStatus } = useModalContext();
  const { plan } = usePlanContext();
  // const [revisions, setRevisions] = useState([]);
  // const [Loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { revisions, quota, setRevisions, getRevisions, Loading } =
    useStudentRevisionContext();

  return (
    <>
      {revisions != null && quota != null ? (
        <main className="">
          <PageHeading
            title={"Revision"}
            rightContent={
              <UpgradeWrapper
                defaultPlan={plan}
                used={quota.today}
                max={5}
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
                            <CreateRevision
                              getRevisions={getRevisions}
                              quota={quota}
                            />
                          ),
                          title: "New Revision",
                        }))
                      }
                      Icon={Zap}
                      text={"Ask AI"}
                    />
                  </div>
                }
              />
            }
          />
          <div className="p-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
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
            {/* <div className="flex flex-col md:flex-row gap-4 mb-8">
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
            </div> */}

            {/* <!-- Revision Grid --> */}
            <div className="flex flex-col gap-2">
              {/* <!-- Card  --> */}
              {revisions?.map((revision, idx) => {
                return <RevisionCard revision={revision} />;
              })}
            </div>
          </div>
        </main>
      ) : (
        <CircularLoading />
      )}
    </>
  );
}

export default Revisions;
