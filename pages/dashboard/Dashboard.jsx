import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import LargeOverviewCard from "../../components/LargeOverviewCard";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";

function Dashboard() {
  const { schoolProfiles } = useSchoolProfilesContext();

  // useEffect(()=>{
  //   getSchools()
  // },[])
  document.title = "Dashboard - SchoolMummy";
  return (
    <div className="md:p-5 p-3">
      <div className="">
        <span className="text-2xl font-semibold">Dashboard</span>
      </div>
      <div className="mt-10">
        {schoolProfiles != null ? (

                <div className="grid md:grid-cols-2 mt-10 gap-5">
              <LargeOverviewCard
                title={"Schools"}
                number={schoolProfiles?.length}
                text={
                  !schoolProfiles?.length
                    ? "You have not added any school."
                    : false
                }
                Button={
                  !schoolProfiles?.length ? (
                    <Button
                      size="sm"
                      to={`/business/school/add-school`}
                      text={"+ Add school"}
                    />
                  ) : (
                    <Button
                      size="sm"
                      to={`/business/schools`}
                      text={"View schools"}
                    />
                  )
                }
              />
            </div>
          
        ) : (
          <CircularLoading />
        )}
      </div>
      {/* <div className="border p-5 mt-10 border-neutral-200 rounded-xl ">
              <div className=" flex justify-between">
                <span className="text-lg rounded-full p-1 bg-blue-50 px-3 font-semibold">
                  For You
                </span>
                <Link to={"/for-you"} className="text-black hover:bg-gray-100 px-2 rounded-full text-sm p-1">
                  See all
                </Link>
              </div>
              <div className="mt-10 flex flex-col items-center">
                <div className="flex flex-col gap-2 w-full items-center">
                  {teacherProfiles?.invitations?.slice(0,4).map((invitation, _) => (
                    <InvitationCard invitation={invitation} />
                  ))}
                </div>
              </div>
            </div> */}
    </div>
  );
}

export default Dashboard;
