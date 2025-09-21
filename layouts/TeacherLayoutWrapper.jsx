import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { StudentsContextProvider } from "../contexts/teacher/StudentsContext";
import { CampusesContextProvider } from "../contexts/teacher/CampusesContext";
import { TeacherPlanContextProvider } from "../contexts/teacher/TeacherPlanContext";
import TeacherLayout from "./TeacherLayout";
import { SchoolProfilesContextProvider } from "../contexts/teacher/SchoolProfilesContext";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";

function TeacherLayoutWrapper() {
  return (
    <>

        {/* <TeacherPlanContextProvider> */}
              {/* <StudentsContextProvider> */}
                {/* <CampusesContextProvider> */}
            <SchoolProfilesContextProvider>
                  <TeacherProfilesContextProvider>
                    <TeacherLayout></TeacherLayout>
                  </TeacherProfilesContextProvider>
            </SchoolProfilesContextProvider>
                {/* </CampusesContextProvider> */}
              {/* </StudentsContextProvider> */}
        {/* </TeacherPlanContextProvider> */}
    </>
  );
}

export default TeacherLayoutWrapper;
