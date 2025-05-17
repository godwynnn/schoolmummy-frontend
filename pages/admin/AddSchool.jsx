import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Link from "../../components/LinkButton";
import Input from "../../components/Input";
import Button from "../../components/Button";
import Select from "../../components/Select";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSectionsContext } from "../../contexts/admin/SectionsContext";

function AddSchool() {
  const { user, setUser } = useUserContext();
  const { setSchools } = useSchoolsContext();
  const navigate = useNavigate();
  const { sections } = useSectionsContext();
  const [sectionsList, setSectionsList] = useState([
    {
      value: "creche",
      title: "Creche",
    },
    {
      value: "day care",
      title: "Day Care",
    },
    {
      value: "nursery",
      title: "Nursery",
    },

    {
      value: "primary",
      title: "Primary",
    },

    {
      value: "secondary",
      title: "Secondary",
    },
  ]);

  useEffect(() => {
    if (sections) {
      let sectionsList = [];
      sections.map((section, _) =>
        sectionsList.push({ value: section.id, title: section.name })
      );
      setSectionsList(() => ({ options: sectionsList }));
    }
  }, [sections]);

  const [gender, setGenders] = useState({options:[
    {
      value: "male",
      title: "Male",
    },
    {
      value: "female",
      title: "Female",
    },
    {
      value: "mixed",
      title: "Mixed",
    },
  ]});

  const [modes, setModes] = useState({options:[
    {
      value: "day",
      title: "Day",
    },
    {
      value: "boarding",
      title: "Boarding",
    },
    {
      value: "both",
      title: "Both",
    },
  ]});

  const [addSchoolForm, setAddSchoolForm] = useState({
    name: "",
    sections:'',
    mode: "",
    gender: "",
    user: user?.id,
  });

  console.log(user)


  const payment = { status: "success" };
  const { isLoading, setIsLoading } = useLoadingContext();

  const submitAddSchoolForm = async (e) => {
    e.preventDefault();

    POST({
      url: "/admin/schools",
      body: addSchoolForm,
     
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toastMessage("success", "School created successfully");
          setSchools((_) => response.schools);
          console.log(response.school)
          navigate(`/admin/school/upload-logo/${response.school.id}`);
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
    <section className="">
      <div className="container pb-3 ">
        <span className="text-lg rounded-full p-1 text-xs bg-gray-200 px-3 font-semibold">
          /Add School
        </span>
      </div>
      {payment?.status == "success" ? (
        <div className="mt-5">
          <div className="flex items-center flex-col">
            <div
              className="border-gray-300 border p-4 rounded-2xl"
              style={{
                maxWidth: "550px",
              }}
            >
              <p className="text-center text-2xl font-semibold mt-5">
                Add School
              </p>

              <div className="mt-2 rounded-5">
                <p className="mt-1 text-center">
                  Setup your school so that students, parents and teachers can
                  find it.
                </p>
              </div>

              <div className="mt-4 p-3">
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAddSchoolForm}
                >
                  <div className="">
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="text"
                        label={"School Name *"}
                        className=""
                        name="school-name"
                        required
                        onChange={(value) => {
                          setAddSchoolForm((current) => ({
                            ...current,
                            name: value,
                          }));
                        }}
                      />
                    </div>
                    <div className="col-xl-12 mt-4 ">
                      <Select
                        multiple={1}
                        label={"Sections (Select all that applies) *"}
                        name={"sections"}
                        id={"sections"}
                        title={"Select Section"}
                        options={sectionsList}
                        onChange={(value)=>{
                          setAddSchoolForm((current)=>(
                            {...current,sections:value}
                          ))
                        }}
                      ></Select>
                    </div>
                    <div className="mt-4 ">
                      <Select
                        required
                        label={"Mode *"}
                        name={"mode"}
                        id={"mode"}
                        title={"Select Mode"}
                        options={modes}
                        setOptions={setModes}
                        value={addSchoolForm.mode}
                        onChange={(value) => {
                          setAddSchoolForm((current) => ({
                            ...current,
                            mode: value,
                          }));
                        }}
                      ></Select>
                    </div>
                    <div className="mt-4 ">
                      <Select
                        label={"Gender accepted *"}
                        name={"gender-accepted"}
                        id={"gender-accepted"}
                        title={"Select accepted gender(s)"}
                        options={gender}
                        setOptions={setGenders}
                        value={addSchoolForm.gender}
                        onChange={(value) => {
                          setAddSchoolForm((current) => ({
                            ...current,
                            gender: value,
                          }));
                        }}
                      ></Select>
                    </div>
                  </div>

                  <p className=" mt-10 text-center">
                    <Button
                      className=""
                      name="register"
                      value="Register"
                      text={"Submit"}
                    />
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border p-10 text-center">
          <p className="uk-text-large uk-text-bold">
            Hi <b>{user.first_name}</b>,
          </p>
          <p className="">
            You can proceed to make payment of
            <b>₦payment.amount|floatformat:2|intcomma </b> for{" "}
            <b>payment.purpose</b>
          </p>

          <div className="text-center mt-10">
            <Link
              to={"/make-payment"}
              className={"w-max"}
              text={"Proceed"}
            ></Link>
          </div>
        </div>
      )}
    </section>
  );
}

export default AddSchool;
