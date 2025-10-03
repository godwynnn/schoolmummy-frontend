// src/pages/Classes.jsx
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Dropdown, DropdownItem } from "flowbite-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { submitRequest } from "../../utils/submitRequest";
import AddClassesForm from "./components/AddClassesForm";

const Classes = () => {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const { setModalStatus } = useModalContext();

  document.title = "Classes - SchoolMummy";

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((profile) => profile.school.id == schoolId)
            ?.school
      );
    }
  }, [schoolId, schoolProfiles]);

  const handleRename = async (cls) => {
    const newName = prompt("Enter new class name:", cls.name);
    if (newName && newName !== cls.name) {
      try {
        await submitRequest({
          url: `/classes/${cls.id}/`,
          method: "PUT",
          data: { name: newName },
        });
        fetchClasses();
      } catch (error) {
        console.error("Error renaming class:", error);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      try {
        await submitRequest({
          url: `/classes/${id}/`,
          method: "DELETE",
        });
        fetchClasses();
      } catch (error) {
        console.error("Error deleting class:", error);
      }
    }
  };

  return (
    <div className="p-6">
      {/* Header */}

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
                      setSchoolProfiles={setSchoolProfiles}
                    />
                  ),
                  title: "Add Class",
                }))
              }
              className=""
              text={"+ Add Class"}
            ></Button>
          </div>

          {/* Classes List */}
          <div className="grid gap-4">
            {school.classes.length > 0 ? (
              school.classes.map((cls) => (
                <div
                  key={cls.id}
                  className="flex justify-between items-center bg-white shadow p-4 rounded-lg"
                >
                  <span className="text-lg font-medium">{cls.name}</span>
                  <Dropdown
                    inline
                    label={<MoreVertIcon />}
                    arrowIcon={false}
                    placement="left-start"
                  >
                    <DropdownItem onClick={() => handleRename(cls)}>
                      <EditIcon fontSize="small" className="mr-2" />
                      Rename
                    </DropdownItem>
                    <DropdownItem onClick={() => handleDelete(cls.id)}>
                      <DeleteIcon
                        fontSize="small"
                        className="mr-2 text-red-500"
                      />
                      Delete
                    </DropdownItem>
                  </Dropdown>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No school. available. Add one!</p>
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
