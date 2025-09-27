import React, { useEffect, useState } from "react";
import Input from "../../components/Input";
import { Link, useNavigate } from "react-router-dom";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import CustomSelect from "../../components/CustomSelect";
import Button from "../../components/Button";
import { useUserContext } from "../../contexts/UserContext";
import { useAnonymousUserContext } from "../../contexts/AnonymousUserContext";

function Signup() {
  const { setIsLoading } = useLoadingContext();
  document.title = "SignUp - SchoolMummy";
  const { setAnonymousUser } = useAnonymousUserContext();

  const [signupForm, setSignupForm] = useState({
    first_name: "",
    last_name: "",
    password: "",
    email: "",
    gender: "",
    date_of_birth:''
  });
  const [gender, setGenders] = useState({
    options: [
      {
        value: "male",
        title: "Male",
      },
      {
        value: "female",
        title: "Female",
      },
    ],
  });

  const [btnDisabled, setBtnStatus] = useState(true);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(signupForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [signupForm]);

  const navigate = useNavigate();
  const submitSignupForm = async (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    POST({ url: "/auth/signup", body: signupForm })
      .then((response) => {
        if (response.status == "success") {
          setAnonymousUser(()=>signupForm)
          navigate("/auth/verify-email");
          toastMessage("success", "Account created successfully");
        } else if (response.error) {
          toastMessage("error", response.error);
        }
        setIsLoading(() => false);
      })
      .catch(() => {
        setIsLoading(() => false);
      });
  };
  return (
    <>
      <p className="text-center text-3xl font-semibold tracking-tight text-gray-900">
        Create Account
      </p>
      <form
        onSubmit={submitSignupForm}
        method="POST"
        className="space-y-4 mt-10"
      >
        <div>
          <Input
            label={"First name"}
            id={"first_name"}
            type={"text"}
            placeholder="Enter first name"
            name={"first_name"}
            required={"1"}
            value={signupForm.first_name}
            onChange={(value) => {
              setSignupForm((current) => ({
                ...current,
                first_name: value,
              }));
            }}
          ></Input>
        </div>
        <div>
          <Input
            label={"Last name"}
            id={"last_name"}
            type={"text"}
            placeholder="Enter your last name"
            name={"last_name"}
            required={"1"}
            value={signupForm.last_name}
            onChange={(value) => {
              setSignupForm((current) => ({
                ...current,
                last_name: value,
              }));
            }}
          ></Input>
        </div>
        <div>
          <Input
            label={"Email address"}
            id={"email"}
            type={"email"}
            placeholder={"Enter email address"}
            name={"email"}
            required={"1"}
            value={signupForm.email}
            onChange={(value) => {
              setSignupForm((current) => ({
                ...current,
                email: value,
              }));
            }}
          ></Input>
        </div>
        <div>
          <Input
            label={"Date of birth"}
            id={"date_of_birth"}
            type={"date"}
            placeholder={"Select date of birth"}
            name={"dat_of_birth"}
            required={"1"}
            value={signupForm.date_of_birth}
            onChange={(value) => {
              setSignupForm((current) => ({
                ...current,
                date_of_birth: value,
              }));
            }}
          ></Input>
        </div>
        <div className="">
          <CustomSelect
            label={"Gender *"}
            name={"gender-accepted"}
            id={"gender-accepted"}
            title={"Select gender"}
            options={gender}
            setOptions={setGenders}
            value={signupForm.gender}
            onChange={(value) => {
              setSignupForm((current) => ({
                ...current,
                gender: value,
              }));
            }}
          ></CustomSelect>
        </div>
        <div>
          <Input
            label={"Password"}
            id={"password"}
            type={"password"}
            placeholder={"Enter password"}
            name={"password"}
            required={"1"}
            value={signupForm.password}
            onChange={(value) => {
              setSignupForm((current) => ({
                ...current,
                password: value,
              }));
            }}
          ></Input>
        </div>
        <div className="text-center">
          <Button
            disabled={btnDisabled}
            text={"Sign up"}
            type="submit"
            className={"w-full"}
          />
        </div>
      </form>

      {/* <p className="mt-10 text-center text-sm/6 text-gray-500">
        Already have an account?{" "}
        <Link
          to="/auth/login"
          className="font-semibold text-indigo-600 hover:text-indigo-500"
        >
          Login
        </Link>
      </p> */}
    </>
  );
}

export default Signup;
