// src/pages/Classes.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { AddDepartmentForm } from "./components/AddDepartmentForm";
import DepartmentItem from "./components/DepartmentItem";

export default function ManageDepartments () {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const { setModalStatus } = useModalContext();

  document.title = "Departments - SchoolMummy";

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((profile) => profile.id == schoolId)
      );
    }
  }, [schoolId, schoolProfiles]);


  return (
    <div className="p-3">

      <div>
        <span className="text-gray-500">School Departments</span>
      </div>
      <div className="container pb-3">
        <p className="text-xl font-semibold ">{school?.name}</p>
      </div>

      {school != null ? (
        <>
          <div className="flex justify-end mb-6">
          

            <Button
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <AddDepartmentForm
                      school={school}
                      setSchoolProfiles={setSchoolProfiles}
                    />
                  ),
                  title: `Add Department`,
                }))
              }
              text={`+ Add department `}
            ></Button>
          </div>

          {/* Classes List */}
          <div className="grid gap-4">
            {school?.departments?.length > 0 ? (
              school?.departments.map((department) => (
             <DepartmentItem school={school} department={department} />
              ))
            ) : (
              <p className="text-gray-500">No departments available. Add one!</p>
            )}
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};
