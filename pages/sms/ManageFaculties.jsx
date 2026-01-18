// src/pages/Classes.jsx
import { useOutletContext, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import AddFacultyForm from "./components/AddFacultyForm";
import FacultyItem from "./components/FacultyItem";

export default function ManageFaculties () {
  const { school, getSchool } = useOutletContext();

  const params = useParams();
  const { setModalStatus } = useModalContext();
  return (
    <div className="">

      <div>
        <span className="font-semibold text-xl">School Faculties</span>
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
                    getSchool={getSchool}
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
             <FacultyItem school={school}  getSchool={getSchool} faculty={faculty} />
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
