import { useNavigate } from "react-router-dom";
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
  document.title = "Revisions - SchoolMummy";
  return (
    <>
      {revisions != null && quota != null ? (
        <main>
          <PageHeading title={"Revision"} />
          <div className="flex items-center justify-center mt-10">
            <div className="max-w-3xl w-full">
              <div className="p-2">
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
                    <div className="">
                      <CreateRevision
                        getRevisions={getRevisions}
                        quota={quota}
                      />
                    </div>
                  }
                />

                {/* <!-- Revision Grid --> */}
                <div className="flex flex-col mt-10">
                  {/* <!-- Card  --> */}
                  {revisions?.map((revision, idx) => {
                    return <RevisionCard revision={revision} />;
                  })}
                </div>
              </div>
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
