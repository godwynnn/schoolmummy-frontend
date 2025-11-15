// src/pages/Cycles.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { submitRequest } from "../../utils/submitRequest";
import AcademicCycleItem from "./components/AcademicCycleItem";
import { AddCycleForm } from "./components/AddCycleForm";

export const AcademicCycleManager = () => {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const { setModalStatus } = useModalContext();

  document.title = "Academic Cycle - SchoolMummy";

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((profile) => profile.id == schoolId)
      );
    }
  }, [schoolId, schoolProfiles]);

  const handleRename = async (cls) => {
    const newName = prompt("Enter new cycle name:", cls.name);
    if (newName && newName !== cls.name) {
      try {
        await submitRequest({
          url: `/cycles/${cls.id}/`,
          method: "PUT",
          data: { name: newName },
        });
        fetchCycles();
      } catch (error) {
        console.error("Error renaming cycle:", error);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this cycle?")) {
      try {
        await submitRequest({
          url: `/cycles/${id}/`,
          method: "DELETE",
        });
        fetchCycles();
      } catch (error) {
        console.error("Error deleting cycle:", error);
      }
    }
  };

  return (
    <div className="p-6">
      {/* Header */}

      <div>
        <span className="text-gray-500">School Cycles</span>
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
                    <AddCycleForm
                      school={school}
                      setSchoolProfiles={setSchoolProfiles}
                    />
                  ),
                  title: `Add ${school.academic_cycle || 'Academic Cycle'} `,
                }))
              }
              className=""
              text={`+ Add ${school.academic_cycle_type || 'Cycle'}`}
            ></Button>
          </div>

          {/* Cycles List */}
          <div className="grid gap-4">
            {school.academic_cycles?.length > 0 ? (
              school.academic_cycles?.map((cycle) => (
             <AcademicCycleItem school={school} cycle={cycle} />
              ))
            ) : (
              <p className="text-gray-500 text-sm">No {school.academic_cycle_type || 'academic cycles'} added. Add one!</p>
            )}
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};
