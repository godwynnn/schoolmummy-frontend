import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { UseCampusesContext } from "../../contexts/school/CampusesContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useTeacherSchoolProfilesContext } from "../../contexts/school/TeacherSchoolProfilesContext";
import { useUserContext } from "../../contexts/UserContext";
import { ENDPOINT } from "../../utils/env";
import { POST } from "../../utils/request";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";

function MakeCampusAdmin() {
  const { user, setUser } = useUserContext();
  const { campuses } = UseCampusesContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(null);
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const params = useParams();
  const teacherId = params.tid;
  const schoolId = params.sid;
  const [campusesList, setCampusesList] = useState("");
  const [teacherAdminCampuses, setTeacherAdminCampuses] = useState("");
  const [makeCampusAdminForm, setMakeCampusAdminForm] = useState({
    campus_ids: "",
    teacher_id: "",
    school_id: "",
  });

  useEffect(() => {
    if (teacherSchoolProfile) {
      setTeacherAdminCampuses((_) => ({
        options: teacherSchoolProfile?.campus_profiles
          ?.filter((profile) => profile.is_admin)
          .map((campus) => ({
            value: campus.campus.id,
            title: campus.campus.name,
          })),
      }));
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        () =>
          schoolProfiles.find((profile, _) => profile.school.id == schoolId)
            ?.school
      );
    }
  }, [schoolProfiles]);

  useEffect(() => {
    if (school) {
      setMakeCampusAdminForm((current) => ({
        ...current,
        school_id: school.id,
      }));
    }
  }, [school]);
  useEffect(() => {
    if (teacherSchoolProfile) {
      setMakeCampusAdminForm((current) => ({
        ...current,
        teacher_id: teacherSchoolProfile.id,
      }));
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setCampusesList(() => ({
        options: teacherSchoolProfile.campus_profiles.map((campus) => ({
          value: campus.campus.id,
          title: campus.campus.name,
        })),
      }));
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    submitRequest({
      url: "/academy/teacher-school-profile",
      method: "GET",
      params: { teacher_id: teacherId, school_id: schoolId },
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
    Object.entries(makeCampusAdminForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [makeCampusAdminForm]);

  const submitMakeCampusAdminForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    POST({
      url: "/academy/make-campus-admin",
      body: makeCampusAdminForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Admin Privilege changed successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(
            `/schools/teacher/profile/${school.id}/${teacherSchoolProfile.id}`
          );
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
    <section className="md:p-5 p-3">
      <div className="mt-5">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Set Teacher Administrator Privilege
            </p>

            <div className="mt-4 p-3 w-full">
              {teacherSchoolProfile && campusesList ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitMakeCampusAdminForm}
                >
                  <div className="">
                    <div className="w-full">
                      {teacherSchoolProfile.avatar ? (
                        <img
                          className="md:w-24 md:h-24 h-20 w-20 mx-auto rounded-full"
                          src={ENDPOINT + teacherSchoolProfile.avatar}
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

                    <div className="col-xl-12 mt-4 ">
                      <CustomSelect
                        label={"Select Campus"}
                        name={"campus"}
                        disableOnSingle={false}
                        multiple={true}
                        id={"campus"}
                        title={"Select Campus"}
                        options={campusesList}
                        selected={teacherAdminCampuses}
                        onChange={(value) =>
                          setMakeCampusAdminForm((current) => ({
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

export default MakeCampusAdmin;
