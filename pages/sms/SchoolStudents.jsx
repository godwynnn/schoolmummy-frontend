import { UserPlus2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import Button from "../../components/Button";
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
          filteredStudentsData.map((ftd) => ftd.id).includes(tsp.user.id),
        ),
      );
  }, [filteredStudentsData]);

  return (
    <div className="">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-xl">Student Manager</p>
        </div>{" "}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            Icon={UserPlus2}
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: <AddStudent getSchool={getSchool} school={school} />,
                title: "Add Student",
              }))
            }
            text={"Add student"}
          />
        </div>
      </div>

      <div className="max-w-xl">
        {school?.student_school_profiles?.length > 0 ? (
          <div className="flex flex-col md:gap-1 gap-1">
            <div className="mt-5">
              <div className="flex justify-center md:justify-start">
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
  );
}
