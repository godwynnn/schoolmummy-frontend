import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import { usePlanContext } from "../../contexts/PlanContext";
import MyJobs from "./components/MyJobs";

export default function My() {
    const { plan, setPlan } = usePlanContext();
  document.title = 'My Jobs - SchoolMummy'

  return (
    <div>
      <PageUpgradeWrapper
        plan={plan}
        plans={[
          { name: "free", limit: 1 },
          { name: "basic", limit: 1 },
          { name: "standard", limit: -1 },
        ]}
        used={1}
        element={<MyJobs />}
      />
    </div>
  );
}
