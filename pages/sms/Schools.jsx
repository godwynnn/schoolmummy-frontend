import { PlusCircleIcon } from "@heroicons/react/20/solid";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSchoolsContext } from "../../contexts/sms/schools/schoolsContext";
import { useUserContext } from "../../contexts/UserContext";
import AddSchool from "./AddSchool";
import SchoolCard from "./components/SchoolCard";

function Schools() {
  const { user } = useUserContext();
  const { schools, setSchools } = useSchoolsContext();
  const { plan } = usePlanContext();
  const { setModalStatus } = useModalContext();

  document.title = "Schools - SchoolMummy";
  return (
    <div>
      <div>
        <span className="text-lg font-semibold">Schools</span>
      </div>
      <div className="mt-10 w-full">
        {schools != null ? (
          schools?.length > 0 ? (
            <div>
              <div className="flex justify-end">
                <Button
                  onClick={() =>
                    setModalStatus(() => ({
                      isOpen: true,
                      content: <AddSchool setSchools={setSchools} />,
                      title: `Add School`,
                    }))
                  }
                  text={"Add School"}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mt-10">
                {schools.map((school, index) => (
                  <SchoolCard school={school} key={school?.id} user={user} />
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
              <p className="text-sm">
                Hi <b>{user.first_name}</b>, you have not added any school yet.
                Click on the button below to add.
              </p>

              <p className="mt-10">
                <Button
                  onClick={() =>
                    setModalStatus(() => ({
                      isOpen: true,
                      content: <AddSchool setSchools={setSchools} />,
                      title: `Add School`,
                    }))
                  }
                  text={"Add School"}
                  icon={<PlusCircleIcon width={22} />}
                />
              </p>
            </div>
          )
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
}

export default Schools;
