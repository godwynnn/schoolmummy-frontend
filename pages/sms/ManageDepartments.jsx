// src/pages/Classes.jsx
import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { AddDepartmentForm } from "./components/AddDepartmentForm";
import DepartmentItem from "./components/DepartmentItem";

export default function ManageDepartments () {
  const { school, getSchool } = useOutletContext();
  const { setModalStatus } = useModalContext();

  return (
    <div className="">

      <div>
        <span className="font-semibold text-xl ">School Departments</span>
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
                    getSchool={getSchool}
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
             <DepartmentItem school={school} getSchool={getSchool} department={department} />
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
