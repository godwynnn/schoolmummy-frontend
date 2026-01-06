import CircularLoading from "../../../components/CircularLoading";
import PersonalDetails from "../../../components/PersonalDetails";
import { useUserContext } from "../../../contexts/UserContext";

function Profile() {
  const { user } = useUserContext();

  return (
    <div className="">
        <div className="">
          <p className="text-sm font-semibold">My personal profile</p>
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
