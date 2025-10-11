import { AIChatHistoriesContextProvider } from "../contexts/ai/AIChatHistoryContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import AILayout from "./AILayout";

export default function AILayoutWrapper() {
  return (
    <>
      <AIChatHistoriesContextProvider>
        <PlanContextProvider>
          <AILayout />
        </PlanContextProvider>
      </AIChatHistoriesContextProvider>
    </>
  );
}
