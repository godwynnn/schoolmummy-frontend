import React from "react";
import Invoices from "../components/Invoices";

function Billing() {
  return (
    <section className="">
      <div className="container border-b border-b-gray-200 pb-3 mb-10 w-full">
        <p className="text-lg">Billing</p>
      </div>
      <Invoices></Invoices>
    </section>
  );
}

export default Billing;
