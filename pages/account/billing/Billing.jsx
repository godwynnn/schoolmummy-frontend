import Invoices from "../../../components/Invoices";
import Subscription from "./components/Subscription";

function Billing() {
  // document.title = "Billing - SchoolMummy";
  return (
    <section className="">
      <div className="">
        <p className="text-lg font-semibold">Billing</p>
      </div>
      <Subscription />
      <div className="mt-10">
        <Invoices></Invoices>
      </div>
    </section>
  );
}

export default Billing;
