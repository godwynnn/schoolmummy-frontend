import Invoices from "../../../components/Invoices";

function Billing() {
  document.title = "Billing - SchoolMummy"
  return (
    <section className="">
        <div className="">
          <p className="text-sm font-semibold">Billing</p>
        </div>

      <div className="mt-10">
        <Invoices></Invoices>
      </div>
    </section>
  );
}

export default Billing;
