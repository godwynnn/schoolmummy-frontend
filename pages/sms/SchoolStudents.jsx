import { Dropdown, DropdownItem, Button as FButton } from "flowbite-react";
import { MoreVertical, UserPlus2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import SearchInput from "../../components/SearchInput";
import { useModalContext } from "../../contexts/ModalContext";
import AddStudent from "./AddStudent";
import StudentItem from "./components/StudentItem";

export default function SchoolStudents() {
  const { school, getSchool } = useOutletContext();
  const params = useParams();
  const { setModalStatus } = useModalContext();
  const [filteredStudents, setFilteredStudents] = useState([]);

  const [filteredStudentsData, setFilteredStudentsData] = useState([]);

  useEffect(() => {
    school && setFilteredStudents(school?.student_school_profiles);
  }, [school]);

  useEffect(() => {
    filteredStudentsData &&
      setFilteredStudents(
        school?.student_school_profiles.filter((tsp) =>
          filteredStudentsData.map((ftd) => ftd.id).includes(tsp.user.id)
        )
      );
  }, [filteredStudentsData]);

  return school != null ? (
    <div className="">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-xl">Student Manager</p>
        </div>{" "}
        <div className="flex items-center gap-2">
          <Dropdown
            label={
              <FButton className="cursor-pointer border-0 hover:bg-gray-100 hover:text-black h-8 w-8 rounded-full p-0">
                <MoreVertical size={20} className="text-gray-500" />
              </FButton>
            }
            arrowIcon={false}
            inline
          >
            <DropdownItem
              className="flex items-center gap-2"
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: <AddStudent getSchool={getSchool} school={school} />,
                  title: "Add Student",
                }))
              }
            >
              <UserPlus2 size={15} />
              <span>Add Student</span>
            </DropdownItem>
          </Dropdown>
        </div>
      </div>

      <div className="w-full">
        {school?.student_school_profiles?.length > 0 ? (
          <div className="flex flex-col md:gap-1 gap-1">
            <div className="mt-5">
              <div className="flex justify-center">
                <SearchInput
                  data={school?.student_school_profiles.map((student, _) => ({
                    ...student.user,
                  }))}
                  setter={setFilteredStudentsData}
                  attributes={["first_name", "last_name"]}
                  placeholder={"Enter Student name to search"}
                />
              </div>
              <div className="mt-10">
                {filteredStudents?.map((studentProfile, _) => (
                  <StudentItem
                  school={school}
                    studentProfile={studentProfile}
                    key={studentProfile.id}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 p-10 rounded-2xl border border-gray-200 text-center w-full">
            <p>No students found</p>

            <div className="mt-5">
              <Button
                text={"Add Student"}
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <AddStudent getSchool={getSchool} school={school} />
                    ),
                    title: "Add Student",
                  }))
                }
              />
            </div>
          </div>
        )}
      </div>
    </div>
  ) : (
    <CircularLoading />
  );
}
