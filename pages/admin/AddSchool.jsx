import React, { useEffect, useState } from "react";
import { UseUserContext } from "../../contexts/UserContext";
import Link from "../../components/LinkButton";
import Input from "../../components/Input";
import Button from "../../components/Button";
import Select from "../../components/Select";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { UseSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useNavigate } from "react-router-dom";
import { UseLoadingContext } from "../../contexts/LoadingContext";

function AddSchool() {
  const { user, setUser } = UseUserContext();
  const { setSchools } = UseSchoolsContext();
  const navigate = useNavigate();
  const [sections, setSections] = useState([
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

  const [gender, setGenders] = useState([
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
  ]);

  const [modes, setModes] = useState([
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
  ]);

  const [addSchoolForm, setAddSchoolForm] = useState({
    name: "",
    sections: sections,
    mode: "",
    gender: "",
    logo: "",
    user: user?.id,
  });

  useEffect(() => {
    setAddSchoolForm((current) => ({ ...current, sections: sections }));
  }, [sections]);

  const payment = { status: "success" };
  const { isLoading, setIsLoading } = UseLoadingContext();

  const submitAddSchoolForm = async (e) => {
    e.preventDefault();
    const createSchoolFormData = new FormData();
    Object.entries(addSchoolForm).forEach((entry) => {
      const [key, value] = entry;
      createSchoolFormData.append(key, value);
    });
    createSchoolFormData.append("logo", addSchoolForm.logo);
    POST({
      url: "/admin/schools",
      body: createSchoolFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toastMessage("success", "School created successfully");
          setSchools((current) => response.schools);
          navigate("/admin/schools");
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
      <div className="container border-b border-b-gray-200 pb-3 mb-10">
        <p className="text-lg">Add Campus</p>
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
              <p className="text-center text-2xl font-semibold mt-5">Add School</p>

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
                        options={sections}
                        setOptions={setSections}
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
                    <div className="mt-4 ">
                      <Input
                        type="file"
                        label={"Upload School Logo *"}
                        className=""
                        name="school-logo"
                        required
                        value={addSchoolForm.logo?.fileName}
                        onChange={(file) =>
                          setAddSchoolForm((current) => ({
                            ...current,
                            logo: file,
                          }))
                        }
                      />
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
