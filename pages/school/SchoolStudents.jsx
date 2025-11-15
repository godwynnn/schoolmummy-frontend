import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import SearchInput from "../../components/SearchInput";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import StudentItem from "./components/StudentItem";

export default function SchoolStudents() {
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const { plan } = usePlanContext();
  const params = useParams();
  const schoolId = params.sid;
  const navigate = useNavigate();

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s.id == schoolId) || "");
    }
  }, [schoolProfiles, schoolId]);
  const [filteredStudents, setFilteredStudents] = useState([]);

  useEffect(() => {
    school &&
      setFilteredStudents(
        school.students?.map((student, _) => ({ ...student.user, ...student }))
      );
  }, [school]);

  return school != null ? (
    <div className="p-3">
      <div>
        <span className="text-gray-500">Student Manager</span>
      </div>
      <div className="container pb-3">
        <p className="text-xl font-semibold ">{school?.name}</p>
      </div>

      <div className="w-full">
        {school?.students?.length > 0 ? (
          <div className="flex flex-col md:gap-1 gap-1">
            <div className="mt-5 flex justify-end">
              <Button
                size="sm"
                to={`/business/school/add-student/${school.id}`}
                text={"+ Add Student"}
              />
            </div>

            <div className="mt-5">
              <div className="flex justify-center">
                <SearchInput
                  data={school.students.map((student, _) => ({
                    ...student,
                    ...student.user,
                  }))}
                  setter={setFilteredStudents}
                  attributes={["first_name", "last_name"]}
                  placeholder={"Enter Student name to search"}
                />
              </div>
              <div className="mt-10">
                {filteredStudents?.map((studentProfile, _) => (
                  <StudentItem
                    studentProfile={studentProfile}
                    key={studentProfile.id}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
              <p>No students found</p>

              <div className="mt-5">
                <Button
                  text={"Add Student"}
                  to={`/business/school/add-student/${school?.id}`}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  ) : (
    <CircularLoading />
  );
}
