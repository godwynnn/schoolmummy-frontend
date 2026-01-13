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

function MakeCampusAdmin({
  school,
  teacherSchoolProfile,
  getTeacherSchoolProfile,
  teacherAdminCampuses,
}) {
  const { setModalStatus } = useModalContext();
  const [campusesList, setCampusesList] = useState("");
  const [makeCampusAdminForm, setMakeCampusAdminForm] = useState({
    campus_ids: "",
    teacher_id: teacherSchoolProfile.user.id,
    school_id: school.id,
  });

  console.log(teacherAdminCampuses)
  useEffect(() => {
    if (teacherSchoolProfile) {
      setMakeCampusAdminForm((current) => ({
        ...current,
        campus_ids: teacherAdminCampuses.map((tac)=>tac.campus.id)
    }))}
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfile && school) {
      setCampusesList(() =>
        teacherSchoolProfile?.teacher_campus_profiles.map((tcp) => ({
          value: tcp.campus.id,
          title: tcp.campus.name,
        }))
      );
    }
  }, [teacherSchoolProfile, school]);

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
          toast.success("Admin Privilege changed successfully");
          getTeacherSchoolProfile();
          setModalStatus(false);
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      })
      .catch((res) => {
        toast.error(res.error || "An error occured");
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

                    <div className=" mt-4 ">
                      <CustomSelect
                        label={"Select Campus"}
                        name={"campus"}
                        disableOnSingle={false}
                        multiple={true}
                        id={"campus"}
                        title={"Select Campus"}
                        options={campusesList}
                        value={makeCampusAdminForm.campus_ids}
                        selected={teacherAdminCampuses.map((tac)=>tac.campus.id)}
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
