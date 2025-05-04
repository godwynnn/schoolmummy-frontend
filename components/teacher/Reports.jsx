import React, { useState } from "react";
import SelectButtonDropdown from "../SelectButtonDropdown";


function Report() {
  const [subjects, setSubjects] = useState('')

  return (
    <div>
      <div className="flex justify-end">
        <SelectButtonDropdown label={"Select Subject"} items={subjects} />
      </div>
    </div>
  );
}

export default Report;
