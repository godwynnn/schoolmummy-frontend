// src/pages/cbt/CreatorTestDetails/CreatorTestDetails.jsx
import { CheckCircle, FileQuestionMark, Settings } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import CustomVerticalTab from "../../../components/CustomVerticalTab";
import NotFound from "../../../components/NotFound";
import { submitRequest } from "../../../utils/submitRequest";
import QuestionBank from "../classroom/cbt/components/QuestionBank";
import TestSubmissions from "../classroom/cbt/components/TestSubmissions";
import TestSettings from "./test/components/TestSettings";

const tabs = [
  { id: 0, title: "Question Bank" },
  { id: 1, title: "Participants" },
  { id: 2, title: "Settings" },
];

const CreatorTestDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(0);
  const [test, setTest] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [submissions, setSubmissions] = useState(null);

  const { classProfile } = useOutletContext();

    document.title = `${test?.title || "Test"} - SchoolMummy`

  const tools = useMemo(
    () => [
      {
        label: "Questions",
        value: "questions",
        icon: FileQuestionMark,
        content: <QuestionBank test={test} />,
      },
      {
        label: "Submissions",
        value: "submissions",
        icon: CheckCircle,
        content: <TestSubmissions submissions={submissions} />,
      },
      {
        label: "Settings",
        value: "settings",
        icon: Settings,
        content: <TestSettings setTest={setTest} test={test} />,
      },
    ],
    [classProfile, test]
  );

  useEffect(() => {
    if (!test) return;

    submitRequest({
      url: "/cbt/test/submissions",
      method: "GET",
      params: { test_id: test.id },
      onSuccess: (response) => {
        setSubmissions(response.data || []);
      },
      onError: () => {
        setSubmissions([]);
      },
    });
  }, [test]);

  useEffect(() => {
    if (id) {
      submitRequest({
        url: "/cbt/school/class/tests",
        method: "GET",
        params: {
          school_class_id: classProfile.school_class.id,
          school_id: classProfile.school.id,
        },
        onSuccess: (response) => {
          if (response.data)
            setTest(response.data.find((test) => test.id == id));
        },

        onError: (res) => {
          setTest(false);
        },
      });
    }
  }, [id]);

  const handleAddQuestion = async (question) => {
    setQuestions((prev) => [...prev, question]);
  };

  const handleUpdateQuestion = async (updated) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === updated.id ? updated : q))
    );
  };

  const handleDeleteQuestion = async (qid) => {
    setQuestions((prev) => prev.filter((q) => q.id !== qid));
  };

  const handleUpdateTest = async (updated) => {
    setTest(updated);
  };

  const handleDeleteTest = async () => {
    toast.success("Test deleted successfully!");
    navigate("..");
  };

  if (test == null) return <CircularLoading />
  if (!test) return <NotFound />
  return <CustomVerticalTab tools={tools} />;
};

export default CreatorTestDetails;
