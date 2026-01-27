"use client";
import CircularLoading from "../../../../components/CircularLoading";
import InvoiceItem from "../../../../components/InvoiceItem";
import { UseInvoicesContext } from "../../../../contexts/InvoicesContext";
function Invoices() {
  const { invoices } = UseInvoicesContext();

  return (
    <div className="container flex w-full flex-col items-center ">
      <div className="flex w-full max-w-[1024px] flex-col items-start">
        <div className="flex w-full flex-col items-center gap-2">
          <span className="w-full font-bold text-3xl">Invoices</span>
        </div>
        <div
          className="flex w-full flex-col items-start gap-6 rounded-md border border-neutral-200 
        px-6 py-6 shadow-sm mt-10"
        >
          <div className="flex w-full flex-col items-start gap-2">
            {invoices ? (
              invoices?.map((invoice, _) => <InvoiceItem invoice={invoice} />)
            ) : (
              <CircularLoading className="self-center" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Invoices;
