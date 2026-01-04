import { usePlanContext } from "../../contexts/PlanContext";
import MyJobs from "./components/MyJobs";

export default function My() {
  const { plan, setPlan } = usePlanContext();
  document.title = "My Jobs - SchoolMummy";

  return (
    <div>
      <MyJobs />
    </div>
  );
}
