import React from 'react'

function AddStudentForm() {
  return (
            <section className="md:p-5 p-2">
          <div className="mt-5">
            <div className="flex items-center flex-col">
              <div
                className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
                style={{
                  maxWidth: "550px",
                }}
              >
                <p className="text-center text-2xl font-semibold mt-5">
                  Add Student
                </p>

                <div className="mt-4 p-3 w-full">
                  <form
                    method="post"
                    id="application-form"
                    encType="multipart/form-data"
                    className="register"
                    onSubmit={submitAddStudentForm}
                  >
                    <div className="">
                      <div className="col-xl-12 mt-4 ">
                        <Input
                          type="text"
                          label={"First Name"}
                          value={AddStudentForm.first_name}
                          className=""
                          placeholder={"Enter Student's First Name"}
                          name="first_name"
                          required
                          onChange={(value) => {
                            setAddStudentForm((current) => ({
                              ...current,
                              first_name: value,
                            }));
                          }}
                        />
                      </div>
                      <div className="col-xl-12 mt-4 ">
                        <Input
                          type="text"
                          label={"Last Name"}
                          value={AddStudentForm.last_name}
                          className=""
                          placeholder={"Enter Student's Last Name"}
                          name="last_name"
                          required
                          onChange={(value) => {
                            setAddStudentForm((current) => ({
                              ...current,
                              last_name: value,
                            }));
                          }}
                        />
                      </div>
                      <div className="col-xl-12 mt-4 ">
                        <Input
                          type="text"
                          label={"Campus"}
                          value={campus.name}
                          className=""
                          disabled={true}
                          name="campus-name"
                          required
                          onChange={(value) => {
                            setAddStudentForm((current) => ({
                              ...current,
                              name: value,
                            }));
                          }}
                        />
                      </div>

                      <div className="col-xl-12 mt-4 ">
                        <CustomSelect
                          required
                          multiple={0}
                          label={"Class"}
                          name={"class"}
                          id={"class"}
                          title={"Select Class"}
                          options={classesList}
                          onChange={(value) => {
                            // let chosenClass = value?.split(" ");
                            // let currentClass = allClasses.filter(
                            //   (selectedClass, _) =>
                            //     selectedClass.index == chosenClass[1] &&
                            //     selectedClass.section.name == chosenClass[0]
                            // )[0];
                            // if (currentClass)
                            setAddStudentForm((current) => ({
                              ...current,
                              current_class: value,
                            }));
                          }}
                        ></CustomSelect>
                      </div>

                      <div className="mt-4 ">
                        <CustomSelect
                          required
                          label={"Mode"}
                          name={"mode"}
                          id={"mode"}
                          title={"Select Mode"}
                          options={modes}
                          setOptions={setModes}
                          value={AddStudentForm.mode}
                          onChange={(value) => {
                            setAddStudentForm((current) => ({
                              ...current,
                              mode: value,
                            }));
                          }}
                        ></CustomSelect>
                      </div>
                      <div className="mt-4 ">
                        <CustomSelect
                          label={"Gender"}
                          required
                          name={"gender-accepted"}
                          id={"gender-accepted"}
                          title={"Select gender"}
                          options={gender}
                          setOptions={setGenders}
                          value={AddStudentForm.gender}
                          onChange={(value) => {
                            setAddStudentForm((current) => ({
                              ...current,
                              gender: value,
                            }));
                          }}
                        ></CustomSelect>
                      </div>
                      <div className="mt-4 border border-neutral-300 p-3 rounded-md">
                        <p className="text-sm text-gray-600">
                          Passport Photograph
                        </p>

                        <div className="flex flex-col items-center justify-center mt-5">
                          {AddStudentForm.passport_photograph && (
                            <img
                              className="h-50"
                              src={`${
                                AddStudentForm.passport_photograph
                                  ? URL.createObjectURL(
                                      AddStudentForm.passport_photograph
                                    )
                                  : ENDPOINT +
                                    AddStudentForm.passport_photograph
                              }`}
                            />
                          )}

                          <div className="mt-4 ">
                            <InputFileUpload
                              placeholder="Select Passport Photograph"
                              accept={".jpg,.png"}
                              onChange={(file) =>
                                setAddStudentForm((current) => ({
                                  ...current,
                                  passport_photograph: file,
                                }))
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className=" mt-10 text-center flex justify-center">
                      <Button
                        disabled={submitBtnDisabled}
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
        </section>
  )
}

export default AddStudentForm