// src/pages/cbt/CreatorTestDetails/CreatorTestDetails.jsx
import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import {
  useNavigate,
  useOutletContext,
  useParams,
  useSearchParams,
} from "react-router-dom";
import useResizeObserver from "use-resize-observer";

import CircularLoading from "../../../../components/CircularLoading";
import { submitRequest } from "../../../../utils/submitRequest";
import QuestionBank from "../cbt/components/QuestionBank";
import TestSettings from "../cbt/TestSettings";
import TestSubmissions from "./components/TestSubmissions";

const CreatorTestDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { classroom } = useOutletContext();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "questions";

  const [activeTab, setActiveTab] = useState(initialTab);
  const [test, setTest] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [submissions, setSubmissions] = useState(null);
  const [tabData, setTabData] = useState([]);

  const { width: UIWidth, ref: UIRef } = useResizeObserver();
  document.title = `${test?.title} - SchoolMummy`

  /* -------------------- Fetch Test -------------------- */
  useEffect(() => {
    if (!classroom) return;

    submitRequest({
      url: "/cbt/classroom/tests",
      method: "GET",
      params: {
        classroom_id: classroom.id,
      },
      onSuccess: (response) => {
        if (response?.data) {
          const found = response.data.find((ts) => ts.id == id);
          setTest(found || false);
        }
      },
      onError: () => {
        setTest(false);
      },
    });
  }, []);

  /* -------------------- Fetch Submissions -------------------- */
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

  /* -------------------- Question Handlers -------------------- */
  const handleAddQuestion = (question) => {
    setQuestions((prev) => [...prev, question]);
  };

  const handleUpdateQuestion = (updated) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === updated.id ? updated : q))
    );
  };

  const handleDeleteQuestion = (qid) => {
    setQuestions((prev) => prev.filter((q) => q.id !== qid));
  };

  const handleDeleteTest = () => {
    toast.success("Test deleted successfully!");
    navigate("..");
  };

  /* -------------------- Tabs Config -------------------- */
  useEffect(() => {
    if (!test) return;

    setTabData([
      {
        label: "Question Bank",
        value: "questions",
        content: (
          <QuestionBank
            test={test}
            questions={questions}
            onAdd={handleAddQuestion}
            onUpdate={handleUpdateQuestion}
            onDelete={handleDeleteQuestion}
          />
        ),
      },
      {
        label: "Submissions",
        value: "submissions",
        content: <TestSubmissions submissions={submissions} />,
      },
      {
        label: "Settings",
        value: "settings",
        content: (
          <TestSettings
          classroom={classroom}
            test={test}
            setTest={setTest}
          />
        ),
      },
    ]);
  }, [test, questions, submissions]);

  /* -------------------- Sync Tab → URL (REPLACE ONLY) -------------------- */
  useEffect(() => {
    setSearchParams({ tab: activeTab }, { replace: true });
  }, [activeTab, setSearchParams]);

  if (test === null) return <CircularLoading />;

  return (
    <div ref={UIRef} className="w-full">
      {/* Header */}

      {/* Tabs */}
      <Tabs value={activeTab} onChange={(val) => setActiveTab(val)}>
        <TabsHeader
          className="rounded-none p-0 fixed flex-col flex bg-white z-10 border-b border-gray-200"
          style={{ width: UIWidth }}
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none ",
          }}
        >
          <div className="p-2">
            <span className="text-gray-600 text-sm">
              {test?.title || "Test Page"}
            </span>
          </div>
          <div className="flex flex-row gap-5 ">
            {tabData.map(({ label, value }) => (
              <Tab
                key={value}
                value={value}
                onClick={() => setActiveTab(value)}
                className={`w-max text-sm p-2 ${
                  activeTab === value ? "text-teal-700" : "text-gray-500"
                }`}
              >
                {label}
              </Tab>
            ))}
          </div>
        </TabsHeader>

        <TabsBody className="pt-24">
          {tabData.map(({ value, content }) => (
            <TabPanel key={value} value={value}>
              {content}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </div>
  );
};

export default CreatorTestDetails;
