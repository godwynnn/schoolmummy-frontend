import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import CustomSelect from "../../../../components/CustomSelect";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { useSubjectsContext } from "../../../../contexts/SubjectsContext";
import { submitRequest } from "../../../../utils/submitRequest";

function EditSubjects({ professionalProfile, setProfessionalProfile }) {
  const [editSubjectForm, setEditSubjectForm] = useState({
    subjects: professionalProfile?.subjects?.map((subject) => subject.id),
  });
  const { setModalStatus } = useModalContext();
  const { subjects, getSubjects } = useSubjectsContext();
  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading, isLoading } = useLoadingContext();
  const [subjectsList, setSubjectsList] = useState([]);
  useEffect(() => {
    if (subjects?.length > 0) {
      setSubjectsList((current) =>
        subjects.map((subject) => ({
          value: subject.id,
          title: subject.name,
        }))
      );
    }
  }, [subjects]);

  useEffect(() => {
    getSubjects();
  }, []);

  useEffect(() => {
    if (!editSubjectForm.subjects) setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [editSubjectForm]);

  const submitEditSubjectForm = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/account/professional",
      data: editSubjectForm,
      method:"PUT",
      setIsLoading,
      onSuccess:(response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success("Subjects edited");
          setProfessionalProfile((_) => response.profile);
          setModalStatus(() => ({ isOpen: false }));
        } else if (response.error == "error") {
          // toastMessage("error", response["error"]);
        }
      },
      onError:(response) => {
        toast.error(response.error || 'Unknown error occured');
        setIsLoading(() => false);
      }
    })
      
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
              value={editSubjectForm.subjects}
              options={subjectsList}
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
        <Button text={"Save Subjects"} disabled={!editSubjectForm.subjects?.length || isLoading} />
      </div>
    </form>
  );
}

export default EditSubjects;
