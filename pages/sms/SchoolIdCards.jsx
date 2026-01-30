import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import CustomHorizontalTab from "../../components/CustomHorizontalTab";
import { useLoadingContext } from "../../contexts/LoadingContext";
import StudentIdCards from "./components/StudentIdCards";
import TeacherIdCards from "./components/TeacherIdCards";

export default function SchoolIdCards() {
  const { school, getSchool } = useOutletContext();
  const { isLoading } = useLoadingContext();
  const [activeTab, setActiveTab] = useState("teachers");
  if (!school)
    return (
      <section className="container mx-auto py-10">
        <CircularLoading />
      </section>
    );

  const tabs = [
    {
      label: "Teachers",
      value: "teachers",
      content: (
        <TeacherIdCards
          data={school.teacher_school_profiles || []}
          school={school}
          role="Teacher"
        />
      ),
    },
    {
      label: "Students",
      value: "students",
      content: (
        <StudentIdCards
          data={school.student_school_profiles || []}
          school={school}
          role="Student"
        />
      ),
    },
  ];

  return (
    <CustomHorizontalTab
      tools={tabs}
      defaultTab={"teachers"}
      title={"School ID Cards"}
    />
  );
}
