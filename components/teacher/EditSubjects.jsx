import React, { useEffect, useState } from "react";
import Input from "../Input";
import Button from "../Button";
import CustomSelect from "../CustomSelect";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import { useModalContext } from "../../contexts/ModalContext";
import { useSubjectsContext } from "../../contexts/SubjectsContext";

function EditSubjects({ teacherProfiles, setTeacherProfiles }) {
  const [editSubjectForm, setEditSubjectForm] = useState({
    subjects: "",
  });
  const { setModalStatus } = useModalContext();
  const { subjects } = useSubjectsContext();
  const [teacherSubjects, setTeacherSubjects] = useState(null);

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();
  const [subjectsList, setSubjectsList] = useState("");

  useEffect(() => {
    if (subjects.length > 0) {
      let subjectsList = [];
      for (let i = 0; i < subjects.length; i++) {
        subjectsList.push({
          value: subjects[i].id,
          title: `${subjects[i].name}`,
        });
      }
      setSubjectsList((current) => ({ options: subjectsList }));
    }
  }, [subjects]);


    useEffect(() => {
      if (teacherProfiles) {  
        if (teacherProfiles.professional.profile.subjects.length > 0) {
          let subjectsList = teacherProfiles.professional.profile.subjects.map((subject) => ({
              value: subject.id,
              title: subject.name,
            }));
          setTeacherSubjects((current) => ({ options: subjectsList }));
        }
      }
    }, [teacherProfiles]);

  useEffect(() => {
    if (!editSubjectForm.subjects) setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [editSubjectForm]);

  const submitEditSubjectForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    PUT({
      url: "/academy/professional",
      body: editSubjectForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Subjects editted successfully");
          setTeacherProfiles((_) => response.profiles);
          setModalStatus(() => ({ isOpen: false }));
        } else if (response.error == "error") {
          // toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  return (
    <form
      onSubmit={submitEditSubjectForm}
      className="relative bg-white rounded-lg "
    >
      <div className="mt-3">
        <div className="">
          <div className="mt-4 ">
            <CustomSelect
              multiple={1}
              label={"Subjects (Select all that applies) *"}
              name={"subjects"}
              id={"subjects"}
              title={"Select subjects"}
              options={subjectsList}
              selected={teacherSubjects}
              onChange={(value) =>
                setEditSubjectForm((current) => ({
                  ...current,
                  subjects: value,
                }))
              }
            ></CustomSelect>
          </div>
          {/* <Input
          max_char={999}
            type={"textarea"}
            value={editSubjectForm?.subjects}
            onChange={(value) =>
              setEditSubjectForm((current) => ({ subjects: value }))
            }
          /> */}
        </div>
      </div>

      <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b ">
        <Button text={"Save Subjects"} disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default EditSubjects;
