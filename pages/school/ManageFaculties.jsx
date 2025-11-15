// src/pages/Classes.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import AddFacultyForm from "./components/AddFacultyForm";
import FacultyItem from "./components/FacultyItem";

export default function ManageFaculties () {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const { setModalStatus } = useModalContext();

  document.title = "Faculties - SchoolMummy";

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
        <span className="text-gray-500">School Faculties</span>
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
                    <AddFacultyForm
                      school={school}
                      setSchoolProfiles={setSchoolProfiles}
                    />
                  ),
                  title: `Add Faculty`,
                }))
              }
              text={`+ Add faculty `}
            ></Button>
          </div>

          {/* Classes List */}
          <div className="grid gap-4">
            {school?.faculties?.length > 0 ? (
              school?.faculties.map((faculty) => (
             <FacultyItem school={school} faculty={faculty} />
              ))
            ) : (
              <p className="text-gray-500">No faculties available. Add one!</p>
            )}
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};
