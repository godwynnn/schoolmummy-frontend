import CircularLoading from "../../../components/CircularLoading";
import PersonalDetails from "../../../components/PersonalDetails";
import { useUserContext } from "../../../contexts/UserContext";

function Profile() {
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

export default Profile;
