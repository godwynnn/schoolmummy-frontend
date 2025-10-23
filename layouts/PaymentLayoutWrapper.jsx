import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import PaymentLayout from "./PaymentLayout";

export function PaymentLayoutWrapper() {
  return (
    <>
        <InvoicesContextProvider>
          <PlanContextProvider>
            <PaymentLayout></PaymentLayout>
          </PlanContextProvider>
        </InvoicesContextProvider>
    </>
  );
}

