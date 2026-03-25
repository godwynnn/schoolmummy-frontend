import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import Input from "../../components/Input";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSchoolsContext } from "../../contexts/sms/schools/schoolsContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";


function ParentCreateJob() {
    const { schools } = useSchoolsContext();
    const { user } = useUserContext();
    const { plan } = usePlanContext()
    const [campusesList, setCampusesList] = useState([]);
    const navigate = useNavigate();
    document.title = "Create Job - SchoolMummy";
    const [children, setChildren] = useState([])
    //   console.log(schools)
    //   console.log(user)


    const [gender] = useState([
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
    ]);
    const [jobType] = useState([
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
    ]);
    const [jobMode, setJobMode] = useState([
        {
            value: "Remote",
            title: "Remote",
        },
        {
            value: "Onsite",
            title: "Onsite",
        },
    ]);
    const [createJobForm, setCreateJobForm] = useState({
        // school: "",
        description: "",
        // requirements: "",
        title: "",
        // subjects: "",
        type: "",
        mode: "",
        duration: 1,
        location: "",
        salary: "",
        created_by_parent: true,
        children_id: ""
    });

    const [subjectsList, setSubjectsList] = useState([]);

    const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);

    useEffect(() => {
        if (createJobForm.school) {
            setSubjectsList((current) =>
                schools
                    .find((sp) => sp.id == createJobForm.school)
                    .subjects.map((subject) => ({
                        value: subject.id,
                        title: subject.name,
                    }))
            );
        }
    }, [createJobForm.school]);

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

    // useEffect(() => {
    //   if (createJobForm.school) {
    //     setCampusesList(() =>
    //       schools
    //         .find((sp) => sp.id == createJobForm.school)
    //         .campuses?.map((campus, _) => ({
    //           value: campus.id,
    //           title: campus.name,
    //         }))
    //     );
    //   }
    // }, [createJobForm.school]);

    const { setIsLoading } = useLoadingContext();

    const submitCreateJobForm = () => {
        submitRequest({
            url: "/job/parent",
            method: "POST",
            data: createJobForm,
            setIsLoading,
            onSuccess: (response) => {
                setIsLoading(() => false);
                if (response["status"] == "success") {
                    toastMessage("success", "Job created successfully");
                    navigate(`/job`);
                } else if (response["status"] == "error") {
                    toastMessage("error", response["error"]);
                }
            },
            onError: (error) => {
                toastMessage("error", error);
                setIsLoading(() => false);
            },
        });
    };




    useEffect(() => {

        submitRequest({
            url: "/parent/children",
            method: "GET",
            setIsLoading,
            onSuccess: (response) => {

                if (response["status"] == "success") {
                    setChildren(response?.data)
                    setIsLoading(() => false);

                } else if (response["status"] == "error") {
                    toastMessage("error", response["error"]);
                    setIsLoading(() => false);
                }
            },
            onError: (error) => {
                toastMessage("error", error);
                setIsLoading(() => false);
            },
        });

    }, [])
    return (
        <>

            <div className="p-2">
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
                                        // max_char={999}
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


                                <div className="mt-4">
                                    <CustomSelect
                                        multiple
                                        options={children.map((val) => ({
                                            title: `${val?.child?.first_name} ${val?.child?.last_name}`,
                                            value: val?.child?.id,
                                        }))}
                                        onChange={(res) =>
                                            setCreateJobForm((current) => ({ ...current, children_id: res }))
                                        }
                            w            value={createJobForm.children_id}
                                        placeholder="Select Children(Child)"
                                        label="Select Children(Child)"
                                    />
                                </div>

                                {/* <div className="mt-4 ">
                    <CustomSelect
                      label={"Subjects"}
                      name={"subjects"}
                      multiple={1}
                      id={"subject"}
                      title={"Select Subject"}
                      value={createJobForm.subjects}
                      options={subjectsList}
                      onChange={(value) =>
                        setCreateJobForm((current) => ({
                          ...current,
                          subjects: value,
                        }))
                      }
                    ></CustomSelect>
                  </div> */}
                                {/* <div className="mt-4 ">
                                    <CustomSelect
                                        label={"Gender"}
                                        name={"gender"}
                                        multiple={0}
                                        id={"gender"}
                                        title={"Select Gender"}
                                        value={createJobForm.gender}
                                        options={gender}
                                        onChange={(value) =>
                                            setCreateJobForm((current) => ({
                                                ...current,
                                                gender: value,
                                            }))
                                        }
                                    ></CustomSelect>
                                </div> */}
                                <div className="mt-4 ">
                                    <CustomSelect
                                        label={"Job Type"}
                                        name={"job-type"}
                                        multiple={0}
                                        id={"job-type"}
                                        title={"Select Job Type"}
                                        value={createJobForm.type}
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
                                        value={createJobForm.mode}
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
                                        label={"Duration(in Hours)"}
                                        placeholder={"Enter Duratin"}
                                        max_char={999}
                                        type={"number"}
                                        aiAssist={plan?.name != 'free'}
                                        value={createJobForm?.duration}
                                        onChange={(value) =>
                                            setCreateJobForm((current) => ({
                                                ...current,
                                                duration: value,
                                            }))
                                        }
                                    />
                                </div>

                                <div className="mt-4">
                                    <Input
                                        label={"Job Description"}
                                        placeholder={"Enter Job Description"}
                                        max_char={999}
                                        type={"textarea"}
                                        aiAssist={plan?.name != 'free'}
                                        value={createJobForm?.description}
                                        onChange={(value) =>
                                            setCreateJobForm((current) => ({
                                                ...current,
                                                description: value,
                                            }))
                                        }
                                    />
                                </div>
                                {/* <div className="mt-4">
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
                  </div> */}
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
                                        label={"Hourly rate"}
                                        placeholder={"Enter Hourly rate"}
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


        </>
    )
}

export default ParentCreateJob