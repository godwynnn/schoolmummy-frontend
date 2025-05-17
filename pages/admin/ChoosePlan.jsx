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
      <div className="container pb-3 ">
        <span className="text-lg rounded-full p-1 text-xs bg-gray-200 px-3 font-semibold">
          /Choose Plan
        </span>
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
