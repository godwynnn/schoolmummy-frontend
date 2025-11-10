import { AIChatHistoriesContextProvider } from "../contexts/ai/AIChatHistoryContext";
import AIChatContextProvider from "../contexts/ai/AIChatContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import AILayout from "./AILayout";

export default function AILayoutWrapper() {
  return (
    <>
    <AIChatContextProvider>
      <AIChatHistoriesContextProvider>
        <PlanContextProvider>
          <AILayout />
        </PlanContextProvider>
      </AIChatHistoriesContextProvider>
    </AIChatContextProvider>
    </>
  );
}
