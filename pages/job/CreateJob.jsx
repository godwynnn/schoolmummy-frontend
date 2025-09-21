import React, { useEffect, useState } from "react";
import CustomSelect from "../../components/CustomSelect";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { useSubjectsContext } from "../../contexts/SubjectsContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import toastMessage from "../../utils/toast";
import { POST } from "../../utils/request";
import { useUserContext } from "../../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";

function CreateJob() {
  const { campuses } = UseCampusesContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const {user}=useUserContext()
  const [campusesList, setCampusesList] = useState("");
  const [schoolsList, setSchoolsList] = useState("");
  const [school, setSchool] = useState(false);
  const navigate = useNavigate();

  const [gender, setGenders] = useState({
    options: [
      {
        value: "Male",
        title: "Male",
      },
      {
        value: "Female",
        title: "Female",
      },
      {
        value: "Both",
        title: "Both",
      },
    ],
  });
  const [jobType, setJobType] = useState({
    options: [
      {
        value: "Part-Time",
        title: "Part-Time",
      },
      {
        value: "Full-Time",
        title: "Full-Time",
      },
      {
        value: "Contract",
        title: "Contract",
      },
    ],
  });
  const [jobMode, setJobMode] = useState({
    options: [
      {
        value: "Remote",
        title: "Remote",
      },
      {
        value: "Onsite",
        title: "Onsite",
      },
    ],
  });
  const [createJobForm, setCreateJobForm] = useState({
    campus: "",
    school: "",
    description: "",
    requirements:'',
    title: "",
    subjects: "",
    type: "",
    mode: "",
    gender: "",
    location: "",
    salary: "",
    user:user.user
  });

  const { subjects, setSubjects } = useSubjectsContext();
  const [subjectsList, setSubjectsList] = useState("");

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);

  useEffect(() => {
    if (subjects.length > 0) {
      setSubjectsList((current) => ({ options: subjects.map((subject)=>({
          value: subject.id,
          title: subject.name,
        }))})) }
    
  }, [subjects])


  useEffect(() => {
    let emptyFields = 0;
    Object.entries(createJobForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });
    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [createJobForm]);

  useEffect(() => {
    if (campuses && createJobForm.school) {
      setCampusesList(() => ({
        options: campuses
          .filter((campus, _) => campus.school == createJobForm.school)
          .map((campus, _) => ({ value: campus.id, title: campus.name })),
      }));
    }
  }, [createJobForm.school, campuses]);

  useEffect(() => {
    if (schools) {
      setSchoolsList(() => ({
        options: schools.map((school, _) => ({
          value: school.id,
          title: school.name,
        })),
      }));
    }
  }, [schools]);
  const { setIsLoading } = useLoadingContext();


    const submitCreateJobForm = () => {
    setIsLoading(() => true);

    POST({
      url: "/job/admin",
      body: createJobForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Job created successfully");
          navigate(`/job/admin`);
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
    <PageUpgradeWrapper
      element={
    <div className="md:p-5 p-3">
      <div className="">
        <p className="text-2xl font-semibold">Create Job</p>
      </div>
      <div className="mt-10">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
                maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Job Details
            </p>
            <div className="w-full">
            <div className="mt-4">
              <Input
                label={"Job Title"}
                placeholder={"Enter Job Title"}
                max_char={999}
                type={"text"}
                value={createJobForm?.title}
                onChange={(value) =>
                  setCreateJobForm((current) => ({
                    ...current,
                    title: value,
                  }))
                }
              />
            </div>
              <div className="mt-4 ">
                <CustomSelect
                  label={"School"}
                  name={"school"}
                  multiple={0}
                  id={"school"}
                  title={"Select school"}
                  options={schoolsList}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      school: value,
                    }))
                  }
                ></CustomSelect>
              </div>
              <div className="mt-4 ">
                <CustomSelect
                  label={"Campus"}
                  name={"campus"}
                  multiple={0}
                  id={"campus"}
                  title={"Select Campus"}
                  options={campusesList}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      campus: value,
                    }))
                  }
                ></CustomSelect>
              </div>
              <div className="mt-4 ">
                <CustomSelect
                  label={"Subjects"}
                  name={"subjects"}
                  multiple={1}
                  id={"subject"}
                  title={"Select Subject"}
                  options={subjectsList}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      subjects: value,
                    }))
                  }
                ></CustomSelect>
              </div>
              <div className="mt-4 ">
                <CustomSelect
                  label={"Gender"}
                  name={"gender"}
                  multiple={0}
                  id={"gender"}
                  title={"Select Gender"}
                  options={gender}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      gender: value,
                    }))
                  }
                ></CustomSelect>
              </div>
              <div className="mt-4 ">
                <CustomSelect
                  label={"Job Type"}
                  name={"job-type"}
                  multiple={0}
                  id={"job-type"}
                  title={"Select Job Type"}
                  options={jobType}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      type: value,
                    }))
                  }
                ></CustomSelect>
              </div>
              <div className="mt-4 ">
                <CustomSelect
                  label={"Job Mode"}
                  name={"job-mode"}
                  multiple={0}
                  id={"job-mode"}
                  title={"Select Mode"}
                  options={jobMode}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      mode: value,
                    }))
                  }
                ></CustomSelect>
              </div>

              <div className="mt-4">
                <Input
                  label={"Job Description"}
                  placeholder={"Enter Job Description"}
                  max_char={999}
                  type={"textarea"}
                  value={createJobForm?.description}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      description: value,
                    }))
                  }
                />
              </div>
              <div className="mt-4">
                <Input
                  label={"Job Requirements"}
                  placeholder={"Enter Job Requirements"}
                  max_char={999}
                  type={"textarea"}
                  value={createJobForm?.requirements}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      requirements: value,
                    }))
                  }
                />
              </div>
              <div className="mt-4">
                <Input
                  label={"Job Location"}
                  placeholder={"Enter Job Location"}
                  max_char={999}
                  type={"text"}
                  value={createJobForm?.location}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      location: value,
                    }))
                  }
                />
              </div>
              <div className="mt-4">
                <Input
                  label={"Salary"}
                  placeholder={"Enter Salary"}
                  max_char={999}
                  type={"number"}
                  value={createJobForm?.salary}
                  onChange={(value) =>
                    setCreateJobForm((current) => ({
                      ...current,
                      salary: value,
                    }))
                  }
                />
              </div>
              <p className=" mt-10 text-center">
                <Button
                  disabled={submitBtnDisabled}
                  onClick={submitCreateJobForm}
                  className=""
                  name="Create"
                  value="Create"
                  text={"Submit"}
                />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
      }
      text={"Upgrade now to create jobs"}
      plans={[
        { name: "free", limit: 0 },
        { name: "basic", limit: 0 },
        { name: "premium", limit: -1 },
      ]}
      />
  );
}

export default CreateJob;
