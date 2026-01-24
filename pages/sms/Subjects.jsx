// src/pages/Subjects.jsx
import { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { useSubjectsContext } from "../../contexts/SubjectsContext";
import { submitRequest } from "../../utils/submitRequest";
import AddSubjectsForm from "./components/AddSubjectsForm";
import SubjectItem from "./components/SubjectItem";

export const Subjects = () => {
  const { school, getSchool } = useOutletContext();
  const { subjects, getSubjects } = useSubjectsContext();

  const { setModalStatus } = useModalContext();

  const handleRename = async (cls) => {
    const newName = prompt("Enter new subject name:", cls.name);
    if (newName && newName !== cls.name) {
      try {
        await submitRequest({
          url: `/subjects/${cls.id}/`,
          method: "PUT",
          data: { name: newName },
        });
        fetchSubjects();
      } catch (error) {
        console.error("Error renaming subject:", error);
      }
    }
  };

  useEffect(() => {
    getSubjects();
  }, []);

  return (
    <div className="">
      {/* Header */}

      <div>
        <span className="font-semibold text-xl ">School Subjects</span>
      </div>

      {school != null ? (
        <>
          <div className="flex justify-end mb-6">
            <Button
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <AddSubjectsForm
                      subjects={subjects}
                      school={school}
                      getSchool={getSchool}
                    />
                  ),
                  title: "Add Subject",
                }))
              }
              className=""
              text={"+ Add Subject"}
            ></Button>
          </div>

          {/* Subjects List */}
          <div className="grid gap-4">
            {school.subjects.length > 0 ? (
              school.subjects.map((sbj) => (
                <SubjectItem
                  school={school}
                  getSchool={getSchool}
                  school_subject={sbj}
                />
              ))
            ) : (
              <p className="text-gray-500">No subjects available. Add one!</p>
            )}
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};
