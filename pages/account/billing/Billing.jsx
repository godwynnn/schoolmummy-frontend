import Invoices from "../../../components/Invoices";

function Billing() {
  document.title = "Billing - SchoolMummy"
  return (
    <section className="">
      <div className="container">
        <span className="text-2xl font-semibold">Billing</span>
      </div>
      <div className="mt-10">
        <Invoices></Invoices>
      </div>
    </section>
  );
}

export default Billing;
