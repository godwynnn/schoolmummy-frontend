// src/pages/Classes.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import AddTestTypesForm from "./components/AddTestTypesForm";
import TestTypeItem from "./components/TestTypeItem";

export const TestTypes = () => {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const { setModalStatus } = useModalContext();

  document.title = "Test Types - SchoolMummy";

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
        <span className="text-gray-500">School Test Types</span>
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
                    <AddTestTypesForm
                      school={school}
                      setSchoolProfiles={setSchoolProfiles}
                    />
                  ),
                  title: "Add Test Type",
                }))
              }
              className=""
              text={"+ Add Test Type"}
            ></Button>
          </div>

          {/* Classes List */}
          <div className="grid gap-4">
            {school.test_types?.length > 0 ? (
              school.test_types?.map((test) => (
             <TestTypeItem school={school} test={test} />
              ))
            ) : (
              <p className="text-gray-500">No test available. Add one!</p>
            )}
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};