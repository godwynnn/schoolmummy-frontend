import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { UseCampusesContext } from "../../contexts/business/school//CampusesContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { ENDPOINT } from "../../utils/env";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

function AssignCampus() {
  const { user, setUser } = useUserContext();
  const { campuses } = UseCampusesContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(false);
  const params = useParams();
  const teacherId = params.tid;
  const schoolId = params.sid;
  const [campusesList, setCampusesList] = useState("");
  const [teacherCampuses, setTeacherCampuses] = useState(null);
  const [assignCampusForm, setAssignCampusForm] = useState({
    campus_ids: "",
    teacher_id: teacherId,
    school_id: schoolId,
  });

  console.log(campusesList)
  document.title = 'Assign Campus - SchoolMummy'
  useEffect(() => {
    if (campuses && teacherSchoolProfile?.teacher_campus_profiles?.length) {
      setTeacherCampuses((_) => (
        teacherSchoolProfile.teacher_campus_profiles?.map((campus) => campus.campus)));
    }
  }, [teacherSchoolProfile, campuses]);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        () => schoolProfiles.find((school, _) => school?.id == schoolId)
      );
    }
  }, [schoolProfiles]);


  useEffect(() => {
    if (teacherSchoolProfile && teacherCampuses) {
      setAssignCampusForm((current) => ({ ...current, campus_ids:teacherCampuses }));
    }
  }, [teacherSchoolProfile, teacherCampuses]);

  // useEffect(() => {
  //   if (teacherSchoolProfile) {
  //     setAssignCampusForm((current) => ({ ...current, teacher_id: teacherSchoolProfile.teacherSchoolProfile }));
  //   }
  // }, [teacherSchoolProfile]);

  useEffect(() => {
    if (school) {
            setTeacherSchoolProfile(school.teacher_school_profiles.find((tsp)=>tsp.user.id == teacherId))

      let campusesList = [];
      school.campuses
        .filter((campus, _) => campus.school == schoolId)
        .map((campus, _) =>
          campusesList.push({ value: campus.id, title: campus.name })
        );
      setCampusesList(() => (campusesList));
    }
  }, [school]);

    // useEffect(() => {
    //   submitRequest({
    //     url: "/academy/teacher-school-profile",
    //     method: "GET",
    //     params: { teacher_id: teacherId,school_id:schoolId },
    //     setIsLoading,
    //     onSuccess: (response) => {
    //       setTeacherSchoolProfile(() => response.profile);
    //     },
    //     onError: (err) => {
    //       toastMessage("error", err?.error || "Failed to get teacher profiles");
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
      url: "/academy/assign-campus",
      body: {...assignCampusForm,campus_ids:campusesList.length>1?assignCampusForm.campus_ids:[assignCampusForm.campus_ids]},
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Campus assigned successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/business/school/assign/class/${schoolId}/${teacherSchoolProfile.user.id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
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
              Assign Teacher to Campus
            </p>

            <div className="mt-4 p-3 w-full">
              {teacherSchoolProfile && campusesList ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAssignCampusForm}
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
                        {teacherSchoolProfile.user.first_name} {teacherSchoolProfile.user.last_name}
                      </h2>
                    </div>

                    <div className=" mt-4 ">
                      <CustomSelect
                        label={"Select Campus"}
                        name={"campus"}
                        multiple = {campusesList.length>1}
                        id={"campus"}
                        title={"Select Campus"}
                        options={campusesList}
                        value={assignCampusForm.campus_ids}
                        selected={teacherCampuses}
                        onChange={(value) =>
                          setAssignCampusForm((current) => ({
                            ...current,
                            campus_ids: value,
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

export default AssignCampus;
