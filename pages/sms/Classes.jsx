// src/pages/Classes.jsx
import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import AddClassesForm from "./components/AddClassesForm";
import ClassItem from "./components/ClassItem";

const Classes = () => {
  const { school, getSchool } = useOutletContext();
  const { setModalStatus } = useModalContext();

  return (
    <div className="">

      <div>
        <span className="font-semibold text-xl">School Classes</span>
      </div>

      {school != null ? (
        <>
          <div className="flex justify-end mb-6">
          

            <Button
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <AddClassesForm
                      school={school}
                      getSchool={getSchool}
                    />
                  ),
                  title: `Add ${school?.academic_class_name || 'Class'}`,
                }))
              }
              className=""
              text={`+ Add ${school?.academic_class_name || 'Class' } `}
            ></Button>
          </div>

          {/* Classes List */}
          <div className="grid gap-4">
            {school.classes.length > 0 ? (
              school.classes.map((cls) => (
             <ClassItem school={school} getSchool={getSchool} school_class={cls} />
              ))
            ) : (
              <p className="text-gray-500">No classes available. Add one!</p>
            )}
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};

export default Classes;
