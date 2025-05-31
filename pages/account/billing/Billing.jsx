import React from "react";
import Invoices from "../../../components/Invoices";

function Billing() {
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
