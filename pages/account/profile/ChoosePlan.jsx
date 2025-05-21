import React from "react";
import Plan from "../../../components/Plan";

function ChoosePlan() {
  console.log('Loading')
  document.title = 'Choose Plan - SchoolMummy'
  const starterPlanFeatures = [
    [
      "Upload results",
      "Add 1 School",
      "Add 1 Campus",
      "Result Checking",
      "Enroll 100 Students",
    ],
    ["Result Checking with PIN","Attendance Marking" , "Accept Admission", 'Job Marketplace','E-Classroom'],
  ];
  const basicPlanFeatures = [
    [
      "Upload results",
      "Add 1 School",
      "Add Unlimited Campuses",
      "Result Checking",
      "Unlimited No. of Students",
      "Result Checking with PIN",
      
      "Attendance Marking",
    ],
    ["Accept Admission",'Job Marketplace','E-Classroom'],
  ];
  const premiumPlanFeatures = [
    [
      "Upload results",
      "Add Unlimited No. of Schools",
      "Add Unlimited No. of Campuses",
      "Result Checking",
      "Unlimited No. of Students",
      "Result Checking with PIN",
      "Attendance Marking",
      "Accept Admission",
      "Job Marketplace",
      "E-Classroom"
    ],
    [],
  ];
  return (
    <section>
      <div className="">
        <span className="text-xl font-semibold">
          Choose Plan
        </span>
      </div>
      <div className="flex flex-wrap gap-5 justify-center mt-10">
        <Plan
          name={"Starter"}
          price={"Free Forever"}
          features={starterPlanFeatures}
        ></Plan>
        <Plan
          name={"Basic"}
          price={"5,000"}
          features={basicPlanFeatures}
        ></Plan>
        <Plan
          name={"Premium"}
          price={"7,000"}
          features={premiumPlanFeatures}
        ></Plan>
      </div>
    </section>
  );
}

export default ChoosePlan;
