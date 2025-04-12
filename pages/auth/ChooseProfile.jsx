import React from "react";
import Button from "../../components/Button";
import { POST } from "../../utils/request";
import { UseUserContext } from "../../contexts/UserContext";
import { UseLoadingContext } from "../../contexts/LoadingContext";
import toastMessage from "../../utils/toast";
import { useNavigate } from "react-router-dom";

function ChooseProfile() {
  const {user, setUser } = UseUserContext();
  const { setIsLoading } = UseLoadingContext();
  const navigate = useNavigate()
    if(!user) navigate('/auth/login')
  const chooseProfile = (profile_type) => {
    setIsLoading(()=>true)
    POST({
      url: "/auth/set-profile",
      body: { profile_type: profile_type },
    }).then((response) => {
      if (response?.status == "success") {
        console.log('Response data')
        console.log(response.data)
        localStorage.setItem("user", JSON.stringify(response.data));
        console.log(response.data)
        setUser(() =>response.data);
        toastMessage("success", "Profile set successfully");
        navigate('/')
        setIsLoading(()=>false)
      } else if (response.error) {
        toastMessage("error", response.error);
      }
      else{
        toastMessage("error", 'Unknown error');
        setIsLoading(()=>false)
      }
    }).catch((error)=>{
        setIsLoading(()=>false)
        toastMessage("error", String(error));
    });
  };

  return (
    <div className="mt-10 flex flex-col items-center">
      <div className=" bg-white p-5">
        <div className="pb-3 mb-10 text-center">
          <p className="text-3xl text-center">Choose Profile Type</p>
          <p className="mt-2">
            Select a profile that applies to you. Profile type helps us to know
            how to serve you better
          </p>
        </div>
        <div className="">
          <div className="rounded-2xl border  p-10">
            <div className="text-left flex flex-col md:flex-wrap lg:flex-row gap-5 mt-10 justify-center">
              <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                <a href="#">
                  <h5 className="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                    Student
                  </h5>
                </a>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  With this profile you will be able to check your results, join
                  classNamees and do much more.
                </p>
                <Button
                  text={"I'm a Student"}
                  onClick={() => chooseProfile("student")}
                  textColor={"text-black"}
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-center  bg-emerald-200 rounded-lg
                     hover:bg-emerald-300 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                />
              </div>

              <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                <a href="#">
                  <h5 className="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                    Teacher
                  </h5>
                </a>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  With this profile you will be able to upload scores, mark
                  attendace and do much more.
                </p>
                <Button
                  text={"I'm a Teacher"}
                  onClick={() => chooseProfile("teacher")}
                  textColor={"text-black"}
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-center  bg-orange-200 rounded-lg
                     hover:bg-orange-300 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                />
              </div>

              <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                <a href="#">
                  <h5 className="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                    School Administrator
                  </h5>
                </a>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  {" "}
                  With this profile you will be able to upload scores, mark
                  attendace and do much more.
                </p>
                <Button
                  text={"I'm a School Admin"}
                  onClick={() => chooseProfile("admin")}
                  textColor={"text-white"}
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-center  bg-blue-600 rounded-lg
                     hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChooseProfile;
