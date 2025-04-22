"use client";
import React from "react";
import Invoice from "./Invoice";
import { UseInvoicesContext } from "../contexts/admin/InvoicesContext";
import CircularLoading from "./CircularLoading";
function Invoices() {
  const {invoices } = UseInvoicesContext()

  return (
    <div className="container flex w-full flex-col items-center bg-default-background py-12">
      <div className="flex w-full max-w-[1024px] flex-col items-start">
        <div className="flex w-full flex-col items-center gap-2">
          <span className="w-full font-bold text-3xl">
            Invoices
          </span>
        </div>

        <div className="flex w-full flex-col items-start gap-6 rounded-md border border-solid border-neutral-border bg-default-background px-6 py-6 shadow-sm">
          <div className="flex w-full flex-col items-start">
            { invoices ? invoices?.map((invoice, _) => (
              <Invoice invoice={invoice} />
            ))
          :
          <CircularLoading className="self-center" />
          }
          </div>
        </div>
      </div>
    </div>
  );
}

export default Invoices;
