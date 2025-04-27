import React, { useEffect, useState } from "react";
import { UseUserContext } from "../../contexts/UserContext";
import Link from "../../components/LinkButton";
import Input from "../../components/Input";
import Button from "../../components/Button";
import Select from "../../components/Select";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { UseSchoolsContext } from "../../contexts/teacher/SchoolsContext";
import { useNavigate } from "react-router-dom";
import { UseLoadingContext } from "../../contexts/LoadingContext";
import JoinSchoolCard from "../../components/teacher/JoinSchoolCard";
import { Search } from "@mui/icons-material";
import filterData from "../../utils/filterList";

function JoinSchool() {
  const { user, setUser } = UseUserContext();
  const { isLoading, setIsLoading } = UseLoadingContext();
  const [school, setSchool] = useState({});
  const [schools, setSchools] = useState("");
  const [filteredSchools, setFilteredSchools] = useState("");

  useEffect(() => {
    setIsLoading(() => true);

    GET({ url: "/academy/schools" })
      .then((response) => {
        setIsLoading(() => false);
        setSchools(() => response.schools);
        setFilteredSchools((current) => response.schools);
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  }, []);


  return (
    <section className="">
      <div className="container border-b border-b-gray-200 pb-3 mb-10">
        <p className="text-lg">Join School</p>
      </div>

      {schools?.length > 0 ? (
        <div>
          <div class="w-full items-center flex justify-center">
            <div class="w-full max-w-sm min-w-[200px]">
              <div class="relative flex items-center justify-center justify-items-center">
                <Search class="absolute w-5 h-5 top-2.5 left-2.5 text-slate-600" />
                <input
                  onChange={(e) => {
                    filterData(e.target.value, schools, setFilteredSchools, [
                      "name",
                      "gender",
                      "mode",
                    ]);
                  }}
                  class="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-10 pr-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                  placeholder="Enter School name to search"
                />
              </div>
            </div>
          </div>

          <div className="w-full flex flex-wrap gap-2 mt-10">
            {filteredSchools.length >0 ? (
              filteredSchools.map((school, index) => (
                <JoinSchoolCard school={school} />
              ))
            ) : (
              <div className="mt-5 p-10 text-center w-full">
                <p>No School found</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-5 p-10 text-center">
          <p>No School found</p>
        </div>
      )}
    </section>
  );
}

export default JoinSchool;
