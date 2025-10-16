import ClassCard from "./components/ClassCard";

export default function TeacherCampusUI({school, campus, teacherCampusProfile}) {
  return (
    <div className="mt-10">
         <div className="grid md:grid-cols-3 gap-5 p-2">
                      {teacherCampusProfile.teacher_class_profiles.length ? (
                        teacherCampusProfile.teacher_class_profiles.map((cls) => (
                          <ClassCard
                            key={cls.id}
                            school={school}
                            campus={campus}
                            cls={cls.class}
                          />
                        ))
                      ) : (
                        <p className="text-sm text-gray-600">No class has been assigned to you. Contact school administrator.</p>
                      )}
                    </div>
    </div>
  )
}
