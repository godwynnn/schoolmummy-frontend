import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTeacherSchoolProfilesContext } from "../../contexts/admin/TeacherSchoolProfilesContext";
import CircularLoading from "../../components/CircularLoading";
import { ENDPOINT } from "../../utils/env";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";
import { submitRequest } from "../../utils/submitRequest";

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
  const [teacherCampuses, setTeacherCampuses] = useState([]);
  const [assignCampusForm, setAssignCampusForm] = useState({
    campus_ids: "",
    teacher_id: teacherId,
    school_id: schoolId,
  });

  document.title = 'Assign Campus - SchoolMummy'
  useEffect(() => {
    if (campuses && teacherSchoolProfile) {
      setTeacherCampuses((_) => ({
        options:teacherSchoolProfile.campus_profiles.map((campus) => ({ value: campus.campus.id, title: campus.campus.name })),
      }));
    }
  }, [teacherSchoolProfile, campuses]);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        () => schoolProfiles.find((school, _) => school?.school?.id == schoolId)?.school
      );
    }
  }, [schoolProfiles]);


  useEffect(() => {
    if (school) {
      setAssignCampusForm((current) => ({ ...current, school_id: school.id }));
    }
  }, [teacherSchoolProfile]);

  // useEffect(() => {
  //   if (teacherSchoolProfile) {
  //     setAssignCampusForm((current) => ({ ...current, teacher_id: teacherSchoolProfile.teacherSchoolProfile }));
  //   }
  // }, [teacherSchoolProfile]);

  useEffect(() => {
    if (school) {
      let campusesList = [];
      school.campuses
        .filter((campus, _) => campus.school == schoolId)
        .map((campus, _) =>
          campusesList.push({ value: campus.id, title: campus.name })
        );
      setCampusesList(() => ({ options: campusesList }));
    }
  }, [school]);

    useEffect(() => {
      submitRequest({
        url: "/academy/teacher",
        method: "GET",
        params: { teacher_id: teacherId,school_id:schoolId },
        setIsLoading,
        onSuccess: (response) => {
          setTeacherSchoolProfile(() => response.profile);
        },
        onError: (err) => {
          toastMessage("error", err?.error || "Failed to get teacher profiles");
        },
      });
    }, []);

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
      url: "/academy/teacher/assign-campus",
      body: assignCampusForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Campus assigned successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/schools/assign/class/${schoolId}/${teacherSchoolProfile.id}`);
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

                    <div className="col-xl-12 mt-4 ">
                      <CustomSelect
                        label={"Select Campus"}
                        name={"campus"}
                        multiple={true}
                        id={"campus"}
                        title={"Select Campus"}
                        options={campusesList}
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
