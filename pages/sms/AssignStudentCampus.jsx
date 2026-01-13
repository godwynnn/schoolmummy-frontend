import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { ENDPOINT } from "../../utils/env";
import { POST } from "../../utils/request";

export default function AssignStudentCampus({studentSchoolProfile, school, getSchool}) {
  const [campusesList, setCampusesList] = useState("");
  const [assignCampusForm, setAssignCampusForm] = useState({
    campus_id: "",
    student_id: studentSchoolProfile.user.id,
    school_id: school.id,
  });
  const {setModalStatus} = useModalContext()

  useEffect(() => {
    if (studentSchoolProfile) {
      setAssignCampusForm((current) => ({
        ...current,
        campus_id:studentSchoolProfile.campus?.id,
      }));
    }
  }, [studentSchoolProfile]);


  useEffect(() => {
    if (school) {

      let campusesList = [];
      school.campuses
        .filter((campus, _) => campus.school == school.id)
        .map((campus, _) =>
          campusesList.push({ value: campus.id, title: campus.name })
        );
      setCampusesList(() => campusesList);
    }
  }, [school]);


  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(assignCampusForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [assignCampusForm]);

  const submitAssignCampusForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    POST({
      url: "/academy/student/assign-campus",
      body: assignCampusForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success("Campus assigned successfully");
          getSchool()
         setModalStatus(false)
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      })
      .catch((res) => {
        toast.error(res.error);
        setIsLoading(() => false);
      });
  };
  return (


            <div className="w-full">
              {studentSchoolProfile && campusesList ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAssignCampusForm}
                >
                  <div className="">
                    <div className="w-full">
                      {studentSchoolProfile.user.avatar ? (
                        <img
                          className="md:w-24 md:h-24 h-20 w-20 mx-auto rounded-full"
                          src={ENDPOINT + studentSchoolProfile.user.avatar}
                          alt={studentSchoolProfile.user.first_name}
                        />
                      ) : (
                        <div className="md:w-20 md:h-20 h-16 w-16 rounded-full mx-auto bg-green-200 items-center justify-center flex">
                          <span className="text-4xl">
                            {studentSchoolProfile?.user?.first_name[0]}
                          </span>
                        </div>
                      )}

                      <h2 className="text-center sm:text-2xl font-semibold mt-3">
                        {" "}
                        {studentSchoolProfile.user.first_name}{" "}
                        {studentSchoolProfile.user.last_name}
                      </h2>
                    </div>

                    <div className=" mt-4 ">
                      <CustomSelect
                        label={"Select Campus"}
                        name={"campus"}
                        id={"campus"}
                        title={"Select Campus"}
                        options={campusesList}
                        value={assignCampusForm.campus_id}
                        selected={studentSchoolProfile.campus?.name}
                        onChange={(value) =>
                          setAssignCampusForm((current) => ({
                            ...current,
                            campus_id: value,
                          }))
                        }
                      ></CustomSelect>
                    </div>
                  </div>

                  <p className=" mt-10 text-center">
                    <Button
                      disabled={submitBtnDisabled}
                      className=""
                      name="register"
                      value="Register"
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
