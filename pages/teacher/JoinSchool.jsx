import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Link from "../../components/LinkButton";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/teacher/SchoolsContext";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import JoinSchoolCard from "../../components/teacher/JoinSchoolCard";
import filterData from "../../utils/filterList";
import SearchInput from "../../components/SearchInput";

function JoinSchool() {
  const { user, setUser } = useUserContext();
  const { isLoading, setIsLoading } = useLoadingContext();
  const [school, setSchool] = useState({});
  const [schools, setSchools] = useState("");
  const [filteredSchools, setFilteredSchools] = useState("");

  useEffect(() => {
    setIsLoading(() => true);

    GET({ url: "/academy/schools" })
      .then((response) => {
        setIsLoading(() => false);
        setSchools(() => response.profiles);
        setFilteredSchools((current) => response.profiles);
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
          <div className="w-full items-center flex justify-center">
            <div className="w-full max-w-sm min-w-[200px]">
              <SearchInput data={schools} setter={setFilteredSchools} />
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
