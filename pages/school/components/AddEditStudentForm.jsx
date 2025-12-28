import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import InputFileUpload from "../../../components/InputFileUpload";
import { ENDPOINT } from "../../../utils/env";

export function AddEditStudentForm({
  onSubmit,
  setForm,
  form,
  school,
  campus,
  student,
}) {
  const [btnDisabled, setBtnStatus] = useState(true);
  const genders = [
    {
      value: "male",
      title: "Male",
    },
    {
      value: "female",
      title: "Female",
    },
  ];

  const not_required_fields = ['department', 'campus', 'campus_id']

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(form).forEach((entry) => {
      const [key, value] = entry;
      if (value === "" && !not_required_fields.includes(key)) {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [form]);

  return (

        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="register"
          onSubmit={onSubmit}
        >
          <div className="">
            <div className=" mt-4 ">
              <Input
                type="text"
                label={"First Name"}
                value={form.first_name}
                className=""
                placeholder={"Enter Student's First Name"}
                name="first_name"
                required
                onChange={(value) => {
                  setForm((current) => ({
                    ...current,
                    first_name: value,
                  }));
                }}
              />
            </div>
            <div className=" mt-4 ">
              <Input
                type="text"
                label={"Last Name"}
                value={form.last_name}
                className=""
                placeholder={"Enter Student's Last Name"}
                name="last_name"
                required
                onChange={(value) => {
                  setForm((current) => ({
                    ...current,
                    last_name: value,
                  }));
                }}
              />
            </div>

            {school.campuses?.length ? (
              <div className=" mt-4 ">
                <CustomSelect
                  required
                  label={"Campus"}
                  name={"campus"}
                  id={"campus"}
                  title={"Select campus"}
                  value={form.campus}
                  selected={form.campus}
                  options={school?.campuses.map((campus) => ({
                    title: campus.name,
                    value: campus.id,
                  }))}
                  onChange={(value) => {
                    setForm((current) => ({
                      ...current,
                      campus: value,
                    }));
                  }}
                ></CustomSelect>
              </div>
            ) : (
              false
            )}

            {school.classes?.length ? (
              <div className=" mt-4 ">
                <CustomSelect
                  required
                  multiple={0}
                  label={"Class"}
                  name={"class"}
                  id={"class"}
                  title={"Select Class"}
                  value={form.school_class}
                  options={school?.classes.map((cls) => ({
                    title: cls.name,
                    value: cls.id,
                  }))}
                  onChange={(value) => {
                    setForm((current) => ({
                      ...current,
                      school_class: value,
                    }));
                  }}
                ></CustomSelect>
              </div>
            ) : (
              false
            )}
            <div className="mt-4 ">
              <CustomSelect
                label={"Gender"}
                required
                name={"gender"}
                id={"gender"}
                title={"Select gender"}
                options={genders}
                value={form.gender}
                onChange={(value) => {
                  setForm((current) => ({
                    ...current,
                    gender: value,
                  }));
                }}
              ></CustomSelect>
            </div>
            {school?.departments?.length ? (
              <div className="mt-4 ">
                <CustomSelect
                  label={"Department"}
                  required
                  name={"department"}
                  id={"department"}
                  title={"Select department"}
                  options={school?.departments.map((dpt) => ({
                    title: dpt.name,
                    value: dpt.id,
                  }))}
                  value={form.department}
                  onChange={(value) => {
                    setForm((current) => ({
                      ...current,
                      department: value,
                    }));
                  }}
                ></CustomSelect>
              </div>
            ) : (
              false
            )}
            <div className="mt-4 border border-neutral-300 p-3 rounded-md">
              <p className="text-sm text-gray-600">Profile Picture</p>

              <div className="flex flex-col items-center justify-center mt-5">
                {student?.user.avatar && (
                  <>
                    <img
                      className="h-20"
                      src={`${ENDPOINT}${student?.user.avatar}`}
                    />
                    <p className="text-sm text-gray-600">Current</p>
                  </>
                )}
                <div className="mt-4 ">
                  <InputFileUpload
                    placeholder="Select Profile Picture"
                    accept={".jpg,.png"}
                    onChange={(file) =>
                      setForm((current) => ({
                        ...current,
                        avatar: file,
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          <p className=" mt-10 text-center flex justify-center">
            <Button
              disabled={btnDisabled}
              className=""
              name="register"
              value="Register"
              text={"Submit"}
            />
          </p>
        </form>
    
  );
}
