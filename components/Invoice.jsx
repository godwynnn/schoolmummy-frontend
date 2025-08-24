import { ChevronRight } from "@mui/icons-material";
import { Badge } from "@mui/material";
import React from "react";
import LinkButton from "./LinkButton";

function Invoice({ invoice }) {
  return (
    <div
      className={`flex w-full flex-wrap items-center gap-4 bg-neutral-50 rounded-xl px-3 py-3 ${
        new Date(invoice.expiry_date).getTime() < new Date().getTime() &&
        invoice.payment.is_paid == false &&
        "bg-red-50"
      }`}
    >
      {/* <div className="flex items-center">
        <Avatar square={true}>A</Avatar>
      </div> */}
      <div className="flex grow shrink-0 basis-0 flex-col ">
        <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
          {invoice?.payment.purpose} {" "}
          {new Date(invoice.expiry_date).getTime() < new Date().getTime() &&
            invoice.payment.is_paid == false && (
              <Badge
                variant="standard"
                className="bg-red-100 rounded-full text-red-800 px-2 text-xs py-1"
                color="primary"
              >
                Overdue{" "}
              </Badge>
            )}
        </span>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-gray-500 text-sm ">
            <span className="">Due</span>
            <span className="text-caption font-caption text-subtext-color">
              {invoice.expiry_date}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-4">
            <span className="text-body-bold font-body-bold text-default-font">
              ₦{invoice?.payment.amount}
            </span>
            {invoice?.payment.is_paid ? (
              <Badge
                variant="standard"
                className="bg-green-100 rounded-md text-green-800 px-3 text-sm py-1"
                color="primary"
              >
                Paid
              </Badge>
            ) : (
              <LinkButton
                text={"Pay"}
                to={`/pay/make-payment/${invoice.payment.reference}`}
                variant="standard"
                className="px-1text-green-800 text-sm shadow-md"
                color="primary"
              />
            )}
          </div>
        </div>
      </div>
      {/* <ChevronRight className="text-heading-3 font-heading-3 text-neutral-400" /> */}
    </div>
  );
}

export default Invoice;
