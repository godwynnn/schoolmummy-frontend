import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { ENDPOINT } from "../../utils/env";
import { submitRequest } from "../../utils/submitRequest";

function AssignSubject({
  school,
  getTeacherSchoolProfile,
  teacherSchoolProfile,
}) {
  const { setModalStatus } = useModalContext();
  const [campusesList, setCampusesList] = useState(null);
  const [teacherClasses, setTeacherClasses] = useState(null);
  const [teacherSubjects, setTeacherSubjects] = useState(null);
  const [assignSubjectForm, setAssignSubjectForm] = useState({
    school_class_id: "",
    teacher_id: teacherSchoolProfile.user.id,
    school_id: school.id,
    subject_ids: "",
  });
  useEffect(() => {
    if (teacherSchoolProfile) {
      teacherSchoolProfile.teacher_class_profiles.filter((tcp) => tcp.campus.id)
        .length &&
        setCampusesList(() =>
          Array.from(
            new Map(
              teacherSchoolProfile.teacher_class_profiles?.map((clp) => [
                clp.campus.id,
                {
                  value: clp.campus.id,
                  title: clp.campus.name,
                },
              ]) || [],
            ).values(),
          ),
        );
    }
  }, [teacherSchoolProfile]);

  // useEffect(() => {
  //   submitRequest({
  //     url: "/academy/teacher-school-profile",
  //     method: "GET",
  //     params: { teacher_id: teacherId, school_id: schoolId },
  //     setIsLoading,
  //     onSuccess: (response) => {
  //       setTeacherSchoolProfile(() => response.profile);
  //     },
  //     onError: (err) => {
  //       toastMessage("error", err?.error || "Failed to get teacher profiles");
  //     },
  //   });
  // }, []);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setTeacherClasses((current) =>
        teacherSchoolProfile.teacher_class_profiles?.map((cp) => ({
          value: cp.school_class.id,
          title: `${cp.school_class?.name} ${cp.campus?.name || ""}`,
        })),
      );
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setAssignSubjectForm((current) => ({ ...current, subject_ids: "" }));
      setTeacherSubjects((current) => []);

      if (teacherSchoolProfile.teacher_class_profiles.length > 0) {
        let subjectsList = teacherSchoolProfile.teacher_class_profiles
          .find(
            (teacherClassProfile, _) =>
              teacherClassProfile.id == assignSubjectForm.school_class_id,
          )
          ?.subjects.map((subject) => subject.id);
        setTeacherSubjects((current) => subjectsList);
      }
    }
  }, [assignSubjectForm.school_class_id]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(assignSubjectForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [assignSubjectForm]);

  const submitAssignSubjectForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    submitRequest({
      url: "/academy/assign-subject",
      data: assignSubjectForm,
      setIsLoading,
      onSuccess: (res) => {
        if (res["status"] == "success") {
          getTeacherSchoolProfile();
          toast.success("Subjects assigned successfully");
          setModalStatus(false);
        } else if (res["status"] == "error") {
          toast.error(res["error"]);
        }
      },
      onError: (res) => {
        toast.error(res.error);
      },
    });
  };

  return (
    <div className="w-full">
      {teacherSchoolProfile && school && teacherClasses ? (
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="register"
          onSubmit={submitAssignSubjectForm}
        >
          <div className="">
            <div className="w-full">
              {teacherSchoolProfile.user.avatar ? (
                <img
                  className="md:w-24 md:h-24 h-20 w-20 mx-auto rounded-full"
                  src={ENDPOINT + teacherSchoolProfile.user.avatar}
                  alt={teacherSchoolProfile.user.first_name}
                />
              ) : (
                <div className="md:w-20 md:h-20 h-16 w-16 rounded-full mx-auto bg-green-200 items-center justify-center flex">
                  <span className="text-4xl">
                    {teacherSchoolProfile?.user?.first_name[0]}
                  </span>
                </div>
              )}

              <h2 className="text-center sm:text-2xl font-semibold mt-3">
                {" "}
                {teacherSchoolProfile.user.first_name}{" "}
                {teacherSchoolProfile.user.last_name}
              </h2>
            </div>
            {campusesList?.length && (
              <div className=" mt-4 ">
                <CustomSelect
                  label={"Select Campus"}
                  name={"campus"}
                  id={"campus"}
                  title={"Select Campus"}
                  options={campusesList}
                  value={assignSubjectForm.campus_id}
                  onChange={(value) =>
                    setAssignSubjectForm((current) => ({
                      ...current,
                      campus_id: value,
                    }))
                  }
                ></CustomSelect>
              </div>
            )}
            <div className="mt-4 ">
              <CustomSelect
                label={"Class"}
                name={"class"}
                // selected={campus.sections.split("|")}
                id={"class"}
                title={"Select Class"}
                value={assignSubjectForm.school_class_id}
                options={teacherClasses}
                // selected={teacherClasses}
                onChange={(value) =>
                  setAssignSubjectForm((current) => ({
                    ...current,
                    school_class_id: value,
                  }))
                }
              ></CustomSelect>
            </div>
            <div className="mt-4 ">
              <CustomSelect
                multiple={1}
                label={"Subjects (Select all that applies) *"}
                name={"subjects"}
                // selected={campus.sections.split("|")}
                id={"subjects"}
                title={"Select subjects"}
                options={school.subjects?.map((subject) => ({
                  title: subject.name,
                  value: subject.id,
                }))}
                selected={teacherSubjects}
                value={assignSubjectForm.subject_ids}
                onChange={(value) =>
                  setAssignSubjectForm((current) => ({
                    ...current,
                    subject_ids: value,
                  }))
                }
              ></CustomSelect>
            </div>
          </div>

          <p className=" mt-10 text-center">
            <Button
              disabled={submitBtnDisabled || isLoading}
              className=""
              isLoading={isLoading}
              text={"Submit"}
            />
          </p>
        </form>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default AssignSubject;
