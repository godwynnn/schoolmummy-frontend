import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../../../../components/CircularLoading";
import { useTeacherProfilesContext } from "../../../../../contexts/teacher/TeacherProfiles";
import { submitRequest } from "../../../../../utils/submitRequest";
import AssignmentForm from "../../components/AssignmentForm";

function EditAssignment() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const params = useParams();
  const [profile, setProfile] = useState(null);
  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [teacherSubjects, setTeacherSubjects] = useState(null);
  const schoolId = params.sid;
  const campusId = params.cpid;
  const classId = params.clid;
  const assignmentId = params.asid;

  useEffect(() => {
    if (teacherProfiles) {
      setProfile(
        teacherProfiles.teacher_class_profiles.find(
          (p) =>
            p.school_class.id === classId &&
            p.school.id === schoolId &&
            p.campus.id === campusId
        )
      );
    }
  }, [teacherProfiles, classId, schoolId, campusId]);

  useEffect(() => {
    if (profile) {
      let subjects = profile.subjects.map((subject) => ({
        value: subject.id,
        title: subject.name,
      }));
      setTeacherSubjects((current) => ({ options: subjects }));
    }
  }, [profile]);

  useEffect(() => {
    if (assignmentId) {
      submitRequest({
        url: `/classroom/teacher/assignment`,
        method: "GET",
        params: {
          school_id: schoolId,
          campus_id: campusId,
          classroom_class: classId,
          assignment_id: assignmentId,
        },
        setIsLoading: setLoading,
        retries: 2,
        retryDelay: 1500,
        onSuccess: (res) => {
          setAssignment({
            title: res.assignment.title,
            description: res.assignment.description,
            due_date: res.assignment.due_date,
            week: res.assignment.week,
            subject: res.assignment.subject.id,
            school: res.assignment.school.id,
            campus: res.assignment.campus.id,
            id: res.assignment.id,
            classroom_class: res.assignment.classroom_class,
            attachment: res.assignment.attachment,
          });
        },
        onError: (err) => {
        },
      });
    }
  }, [assignmentId]);

  if (!profile) return null;
  if (loading) return <CircularLoading />;

  return (
    <section className="md:p-5 p-2">
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-xl font-semibold text-teal-700 mb-4">
          Edit Assignment
        </h1>
        {
          teacherSubjects && profile ? 
          <AssignmentForm
            teacherSubjects={teacherSubjects}
            profile={profile}
            initialValues={assignment}
            isEdit
            assignmentId={assignmentId}
          />
          :
          <CircularLoading />
        }
      </div>
    </section>
  );
}

export default EditAssignment;
