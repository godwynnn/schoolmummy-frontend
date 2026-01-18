import CircularLoading from "../../components/CircularLoading";
import { useSchoolsContext } from "../../contexts/sms/schools/SchoolsContext";
import { useUserContext } from "../../contexts/UserContext";
import SchoolCard from "./components/SchoolCard";

export default function Dashboard() {
  const { schools } = useSchoolsContext();
  const { user } = useUserContext();

  // useEffect(()=>{
  //   getSchools()
  // },[])
  document.title = "SMS Dashboard - SchoolMummy";
  return (
    <div className="">
      <div>
        <p className="text-lg font-semibold">Overview</p>
      </div>

      <div className="border p-2 mt-10 border-neutral-200 rounded-xl ">
        <div className=" flex justify-between">
          <span className="rounded-lg p-1  px-3 font-medium text-xs">
            Your Schools
          </span>
        </div>

        <div className="mt-10 w-full">
          {schools != null ? (
            schools.length ? (
              <div className="grid md:grid-cols-2 gap-2">
                <>
                  {schools.slice(0, 2)?.map((school, index) => (
                    <SchoolCard key={school.id} school={school} />
                  ))}
                </>
              </div>
            ) : (
              <div className="text-sm">
                <p>You have not created nor joined any school yet</p>
              </div>
            )
          ) : (
            <CircularLoading />
          )}
        </div>
      </div>
    </div>
  );
}
