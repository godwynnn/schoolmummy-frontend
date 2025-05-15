import React from "react";
import Invoices from "../components/Invoices";

function Billing() {
  return (
    <section className="">
           <div className="container pb-3 ">
        <span className="text-lg rounded-full p-1 text-xs bg-gray-200 px-3 font-semibold">/Billing</span>
      </div>
      <Invoices></Invoices>
    </section>
  );
}

export default Billing;
