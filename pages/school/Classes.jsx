// src/pages/Classes.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolsContext } from "../../contexts/business/schools/schoolsContext";
import AddClassesForm from "./components/AddClassesForm";
import ClassItem from "./components/ClassItem";

const Classes = () => {
  const { schools, setSchools } = useSchoolsContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const { setModalStatus } = useModalContext();

  document.title = "Classes - SchoolMummy";

  useEffect(() => {
    if (schools) {
      setSchool(
        (_) =>
          schools.find((profile) => profile.id == schoolId)
      );
    }
  }, [schoolId, schools]);


  return (
    <div className="p-3">

      <div>
        <span className="text-gray-500">School Classes</span>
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
                    <AddClassesForm
                      school={school}
                      setSchools={setSchools}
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
             <ClassItem school={school} school_class={cls} />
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
