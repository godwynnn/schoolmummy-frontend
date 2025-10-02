// src/pages/Classes.jsx
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Dropdown, DropdownItem } from "flowbite-react";
import { useEffect, useState } from "react";
import Button from "../../components/Button";
import { submitRequest } from "../../utils/submitRequest";

const Classes = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      submitRequest({
        url: "/classes/",
        method: "GET",
        onSuccess: (res) => {
          setClasses(res || []);
        },
      });
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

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
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Classes</h1>
        <Button
          to="/create-class"
          className=""
          text={"+ Add Class"}
        >
          
        </Button>
      </div>

      {/* Classes List */}
      <div className="grid gap-4">
        {classes.length > 0 ? (
          classes.map((cls) => (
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
                  <DeleteIcon fontSize="small" className="mr-2 text-red-500" />
                  Delete
                </DropdownItem>
              </Dropdown>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No classes available. Add one!</p>
        )}
      </div>
    </div>
  );
};

export default Classes;
