import PersonalDetails from "../../../components/PersonalDetails";
import { useUserContext } from "../../../contexts/UserContext";
import CircularLoading from "../../../components/CircularLoading";

function AdminProfile() {
  const { user } = useUserContext();

  return (
    <div className="relative container">
      <div className="">
        <span className="text-2xl font-semibold">My Profile</span>
      </div>

      {user ? (
        <div className="mt-5">
          <PersonalDetails user={user} />
        </div>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default AdminProfile;
