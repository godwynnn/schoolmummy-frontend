import React from "react";
import Plan from "../../components/Plan";

function Upgrade() {
  const freePlanFeatures = [
    ["Upload reports", "Add 1 Campus", "Student Cesult Checking","Enroll 100 Students"],
    ["Report Checking with PIN", "Accept Admission", "Attendance Marking"],
  ];
  const premiumPlanFeatures = [
    [
      "Upload reports",
      "Add Unlimited Campuses",
      "Student Report Checking",
      "Unlimited Number of Students",
      "Report Checking with PIN",
      "Accept Admission",
      "Attendance Marking",
    ],
    [],
  ];
  return (
    <section>
              <div className="container border-b border-b-gray-200 pb-3 mb-10">
        <p className="text-2xl font-semibold">Choose Plan</p>
      </div>
    <div className="flex flex-wrap gap-5 justify-center">

      <Plan name={"Free"} price={"0"} features={freePlanFeatures}></Plan>
      <Plan
        name={"Premium"}
        price={"10,000"}
        features={premiumPlanFeatures}
      ></Plan>
    </div>
    </section>
  );
}

export default Upgrade;
