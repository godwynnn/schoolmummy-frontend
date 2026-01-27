import { Badge } from "@mui/material";
import formatCurrency from "../utils/formatCurrency";
import Button from "./Button";

export default function InvoiceItem({ invoice }) {
  return (
    <div
      className={`w-full flex-wrap items-center gap-4 bg-neutral-50 rounded-xl px-3 py-3 relative`}
    >
      <div className="absolute top-2 right-2">
        {invoice?.payment?.is_paid ? (
          <Badge
            variant="businessplus"
            className="bg-green-100 rounded-full text-green-800 px-3 text-xs py-1"
            color="primary"
          >
            Paid
          </Badge>
        ) : (
          <Badge
            variant="businessplus"
            className="bg-amber-400 rounded-full text-black px-3 text-xs py-1"
            color="primary"
          >
            Unpaid
          </Badge>
        )}
      </div>
      {/* <div className="flex items-center">
        <Avatar square={true}>A</Avatar>
      </div> */}
      <p>
        {" "}
        <span className="font-bold">
          {" "}
          {formatCurrency(invoice?.amount, "NGN")}
        </span>
      </p>
      <div className="flex flex-col flex-1 ">
        <span className="">
          {invoice?.purpose}{" "}
          {new Date(invoice.expiry_date).getTime() < new Date().getTime() &&
            invoice.payment?.is_paid == false && (
              <Badge
                variant="businessplus"
                className="bg-red-100 rounded-full text-red-800 px-2 text-xs py-1"
                color="primary"
              >
                Overdue{" "}
              </Badge>
            )}
        </span>
        <div className="flex flex-wrap items-center flex-1 justify-between gap-4 mt-5">
          <div className="flex gap-2">
            <Button
              text={"View details"}
              to={`invoices/${invoice.reference}`}
            />
            {!invoice?.payment?.is_paid && (
              <Button
                text={"Pay"}
                to={`/pay/make-payment/${invoice.reference}`}
              />
            )}
          </div>
        </div>
      </div>
      {/* <ChevronRight className="text-heading-3 font-heading-3 text-neutral-400" /> */}
    </div>
  );
}
