// src/pages/Sessions.jsx
import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import AddSessionsForm from "./components/AddSessionsForm";
import SessionItem from "./components/SessionItem";

export const SessionsManager = () => {
  const { school, getSchool } = useOutletContext();

  const { setModalStatus } = useModalContext();

  const handleRename = async (cls) => {
    const newName = prompt("Enter new session name:", cls.name);
    if (newName && newName !== cls.name) {
      try {
        await submitRequest({
          url: `/sessions/${cls.id}/`,
          method: "PUT",
          data: { name: newName },
        });
        fetchSessions();
      } catch (error) {
        console.error("Error renaming session:", error);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this session?")) {
      try {
        await submitRequest({
          url: `/sessions/${id}/`,
          method: "DELETE",
        });
        fetchSessions();
      } catch (error) {
        console.error("Error deleting session:", error);
      }
    }
  };

  return (
    <div className="">
      {/* Header */}

      <div>
        <span className="font-semibold text-xl ">School Sessions</span>
      </div>
      {school != null ? (
        <>
          <div className="flex justify-end mb-6">
          

            <Button
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <AddSessionsForm
                      school={school}
                      getSchool={getSchool}
                    />
                  ),
                  title: "Add Session",
                }))
              }
              className=""
              text={"+ Add Session"}
            ></Button>
          </div>

          {/* Sessions List */}
          <div className="grid gap-4">
            {school.sessions.length > 0 ? (
              school.sessions.map((session) => (
             <SessionItem school={school} session={session} />
              ))
            ) : (
              <p className="text-gray-500">No sessions available. Add one!</p>
            )}
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};
