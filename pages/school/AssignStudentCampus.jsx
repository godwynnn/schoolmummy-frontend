import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { ENDPOINT } from "../../utils/env";
import { POST } from "../../utils/request";

export default function AssignStudentCampus() {
  const {school, setSchool} = useOutletContext()
  const [studentSchoolProfile, setStudentSchoolProfile] = useState(null);
  const params = useParams();
  const studentId = params.stid;
  const schoolId = params.sid;
  const [campusesList, setCampusesList] = useState("");
  const [assignCampusForm, setAssignCampusForm] = useState({
    campus_id: "",
    student_id: studentId,
    school_id: schoolId,
  });

  document.title = "Assign Campus - SchoolMummy";
  useEffect(() => {
    if (studentSchoolProfile) {
      setAssignCampusForm((current) => ({
        ...current,
        campus_id:studentSchoolProfile.campus?.id,
      }));
    }
  }, [studentSchoolProfile]);

  // useEffect(() => {
  //   if (studentSchoolProfile) {
  //     setAssignCampusForm((current) => ({ ...current, student_id: studentSchoolProfile.studentSchoolProfile }));
  //   }
  // }, [studentSchoolProfile]);

  useEffect(() => {
    if (school) {
      setStudentSchoolProfile(
        school.student_school_profiles.find((sp) => sp.user.id == studentId)
      );

      let campusesList = [];
      school.campuses
        .filter((campus, _) => campus.school == schoolId)
        .map((campus, _) =>
          campusesList.push({ value: campus.id, title: campus.name })
        );
      setCampusesList(() => campusesList);
    }
  }, [school]);

  console.log(campusesList, studentSchoolProfile)

  // useEffect(() => {
  //   submitRequest({
  //     url: "/academy/student-school-profile",
  //     method: "GET",
  //     params: { student_id: studentId,school_id:schoolId },
  //     setIsLoading,
  //     onSuccess: (response) => {
  //       setStudentSchoolProfile(() => response.profile);
  //     },
  //     onError: (err) => {
  //       toastMessage("error", err?.error || "Failed to get student profiles");
  //     },
  //   });
  // }, []);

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
          // setSchool((current) => response.profile);
          navigate(
            `/business/schools/${schoolId}/student/profile/${studentSchoolProfile.user.id}`
          );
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
    <section className=" md:p-5 p-3">
      {/* <div className="">
        <p className="text-xl font-semibold">Assign Campus</p>
      </div> */}
      <div className="mt-5">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Assign Student to Campus
            </p>

            <div className="mt-4 p-3 w-full">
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
          </div>
        </div>
      </div>
    </section>
  );
}
