import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AssignmentForm from "./AssignmentForm";
import CircularLoading from "../../../components/CircularLoading";
import { useTeacherProfilesContext } from "../../../contexts/teacher/TeacherProfiles";
import { useSubjectsContext } from "../../../contexts/SubjectsContext";

function CreateAssignment() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const { subjects } = useSubjectsContext();
  const params = useParams();

  const schoolId = params.sid;
  const campusId = params.cpid;
  const classId = params.clid;

  const [profile, setProfile] = useState(null);
  const [teacherSubjects, setTeacherSubjects] = useState(null);

  // Sync profile once teacherProfiles is ready
  useEffect(() => {
    if (teacherProfiles) {
      setProfile(
        teacherProfiles.class_profiles.find(
          (p) =>
            p.class.id === classId &&
            p.school.id === schoolId &&
            p.campus.id === campusId
        )
      );
    }
  }, [teacherProfiles, classId, schoolId, campusId]);

  // Build teacherSubjects list
  useEffect(() => {
    if (profile) {
      let subjects = profile.subjects.map((subject) => ({
        value: subject.id,
        title: subject.name,
      }));
      setTeacherSubjects((current) => ({ options: subjects }));
    }
  }, [profile]);

  if (!teacherSubjects) return <CircularLoading />;

  return (
    <section className="md:p-5 p-2">
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-xl font-semibold text-teal-700 mb-4">
          Create Assignment
        </h1>

        <AssignmentForm
          profile={profile}
          isEdit={false}
          teacherSubjects={teacherSubjects}
          initialValues={{
            school: schoolId,
            campus: campusId,
            classroom_class: classId,
          }}
        />
      </div>
    </section>
  );
}

export default CreateAssignment;
