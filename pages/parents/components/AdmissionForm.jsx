import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import CustomHorizontalTab from "../../../components/CustomHorizontalTab";
import { submitRequest } from "../../../utils/submitRequest";
import RequestSchoolChildAccess from "../../school/RequestSchoolChildAccess";
import AddChild from "./AddChild";
import ExistingChildren from "./ExistingChildren";

function AdmissionForm({ school }) {
  const { sid } = useParams();
  const [children, setChildren] = useState([]);
  const [childData, setChildData] = useState({
    children_id: null,
    school: school?.id,
    school_class: null,
  });
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [mode, setMode] = useState("");

  useEffect(() => {
    setLoading(true);
    setMode("existing");
    submitRequest({
      url: "/parent/children",
      method: "GET",
      onSuccess: (res) => {
        setChildren(res.data.filter((val) => !val.admission_status.approved));
        setLoading(false);
        // toast('successfully Submitted')
      },
      onError: () => {
        setLoading(false);
        toast("Failed to Fetch Data");
      },
    });
  }, []);

  const handleSubmitData = (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    submitRequest({
      url: "/parent/request-admission",
      method: "POST",
      data: childData,
      onSuccess: (res) => {
        // console.log(res)
        setSubmitLoading(false);
        setChildData((prev) => ({ ...prev, children_id: null }));
        toast("successfully Submitted");
      },
      onError: () => {
        setSubmitLoading(false);
        toast("Failed");
      },
    });
  };

  const tools = [
    {
      label: "Select Existing Child",
      value: "Existing",
      content: (
        <ExistingChildren
          handleSubmitData={handleSubmitData}
          childData={childData}
          children={children}
          setChildData={setChildData}
          submitLoading={submitLoading}
          loading={loading}
          setMode={setMode}
          school={school}
        />
      ),
    },

    {
      label: "Add New Child",
      value: "addNewChild",
      content: (
        <AddChild
          submitLoading={submitLoading}
          setMode={setMode}
          setChildren={setChildren}
        />
      ),
    },
    // {
    //     label: "Request Access To Child",
    //     value: "linking",
    //     content: <RequestSchoolChildAccess/>,
    // },
  ];

  return (
    <>
      {mode === "linking" ? (
        <RequestSchoolChildAccess setMode={setMode} />
      ) : (
        <CustomHorizontalTab tools={tools} defaultTab={"Existing"} title={""} />
      )}
    </>
  );
}

export default AdmissionForm;
