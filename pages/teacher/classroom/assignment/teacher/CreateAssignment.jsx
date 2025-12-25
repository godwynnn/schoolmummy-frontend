import { useState } from "react";
import { useSubjectsContext } from "../../../../../contexts/SubjectsContext";
import AssignmentForm from "../../components/AssignmentForm";

function CreateAssignment({classroom, setAssignments}) {
  const { subjects } = useSubjectsContext();
  const [teacherSubjects, setTeacherSubjects] = useState(null);

  // Sync profile once teacherProfiles is ready
  // useEffect(() => {
  //   if (teacherProfiles) {
  //     setProfile(
  //       teacherProfiles.teacher_class_profiles.find(
  //         (p) =>
  //           p.school_class.id === classroom.id &&
  //           p.school.id === schoolId &&
  //           p.campus.id === campusId
  //       )
  //     );
  //   }
  // }, [teacherProfiles, schoolId, campusId]);

  // Build teacherSubjects list
  // useEffect(() => {
  //   if (profile) {
  //     let subjects = profile.subjects.map((subject) => ({
  //       value: subject.id,
  //       title: subject.name,
  //     }));
  //     setTeacherSubjects((current) => ({ options: subjects }));
  //   }
  // }, [profile]);

  // if (!teacherSubjects) return <CircularLoading />;

  return (
    <section className="md:p-5 p-2">
      <div className="max-w-2xl mx-auto p-4">
        {/* <h1 className="text-xl font-semibold text-teal-700 mb-4">
          Create Assignment
        </h1> */}

        <AssignmentForm
          isEdit={false}
          initialValues={{
            classroom: classroom.id,
          }}
          setAssignments={setAssignments}
          classroom={classroom}
        />
      </div>
    </section>
  );
}

export default CreateAssignment;
