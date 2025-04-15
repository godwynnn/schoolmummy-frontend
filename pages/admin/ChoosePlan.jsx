import React from "react";
import Plan from "../../components/admin/Plan";

function ChoosePlan() {
  const freePlanFeatures = [
    ["Upload results", "Add 1 Campus", "Student Cesult Checking","Enroll 100 Students"],
    ["Result Checking with PIN", "Accept Admission", "Attendance Marking"],
  ];
  const premiumPlanFeatures = [
    [
      "Upload results",
      "Add Unlimited Campuses",
      "Student Result Checking",
      "Unlimited Number of Students",
      "Result Checking with PIN",
      "Accept Admission",
      "Attendance Marking",
    ],
    [],
  ];
  return (
    <section>
              <div className="container border-b border-b-gray-200 pb-3 mb-10">
        <p className="text-xl">Make Payment</p>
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

export default ChoosePlan;
