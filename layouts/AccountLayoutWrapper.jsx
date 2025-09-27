import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import AccountLayout from "./AccountLayout";

function AccountLayoutWrapper() {
  return (
    <>
        <InvoicesContextProvider>
          <PlanContextProvider>
            <AccountLayout></AccountLayout>
          </PlanContextProvider>
        </InvoicesContextProvider>
    </>
  );
}

export default AccountLayoutWrapper;
