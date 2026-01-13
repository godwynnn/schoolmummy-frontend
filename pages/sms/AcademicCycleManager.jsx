// src/pages/Cycles.jsx
import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import AcademicCycleItem from "./components/AcademicCycleItem";
import { AddCycleForm } from "./components/AddCycleForm";

export const AcademicCycleManager = () => {
  const { school, getSchool } = useOutletContext();

  const { setModalStatus } = useModalContext();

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
    <div className="">
      {/* Header */}

      <div>
        <span className="font-semibold text-xl ">School Cycles</span>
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
                      getSchool={getSchool}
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
             <AcademicCycleItem school={school} cycle={cycle} getSchool={getSchool} />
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
