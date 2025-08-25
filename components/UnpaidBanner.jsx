import React from "react";

function UnpaidBanner() {
  return (
    <div className="p-4 border bg-amber-50 rounded-2xl w-full text-center">
      <p className="font-semibold text-3xl">Subscription Expired</p>
      <p className="text-md">
        Hello there!, it seems this school's subscription has ended. Kindly
        check with an Administrator and try again.
      </p>
    </div>
  );
}

export default UnpaidBanner;
