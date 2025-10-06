import { Checkbox } from "@mui/material";
import { getData } from "country-list";
import { useEffect, useState } from "react";
import ReactCountryFlag from "react-country-flag";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";

function AddEditCampusForm({ school, setCampusForm, campusForm, campus, onSubmit }) {
  const countries = Object.entries(getData()).map(([code, country]) => ({
    value: country.name,
    title: (
      <span>
        <ReactCountryFlag
          countryCode={country.code}
          svg
          style={{ marginRight: 8 }}
        />
        {country.name}
      </span>
    ),
  }));


  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();
  useEffect(() => {
    let emptyFields = 0;
    Object.entries(campusForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "") {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [campusForm]);

  return (
    <form
      method="post"
      id="application-form"
      encType="multipart/form-data"
      className="register"
      onSubmit={onSubmit}
    >
      <div className="">
        <div className="col-xl-12 mt-4 ">
          <Input
            type="text"
            label={"Campus Name"}
            className=""
            name="campus-name"
            required
            value={campusForm.name}
            onChange={(value) => {
              setCampusForm((current) => ({
                ...current,
                name: value,
              }));
            }}
          />
        </div>
        <div className="col-xl-12 mt-4 ">
          <p className="text-gray-600 text-sm">
            Is this campus in the same country as school?
            <Checkbox
            checked={campusForm?.school_country ? true : false}
              onChange={(e) => {
                setCampusForm((current) => ({
                  ...current,
                  school_country: e.target.checked ? true : false,
                  country: e.target.checked ? school?.country : '',
                }));
              }}
            />
          </p>
          {!campusForm?.school_country && (
            <div className="col-xl-12 mt-4 ">
              <CustomSelect
                required
                label={"Country"}
                name={"country"}
                id={"country"}
                title={"Select country"}
                value={campusForm.country}
                options={countries}
                onChange={(value) => {
                  setCampusForm((current) => ({
                    ...current,
                    country: value,
                  }));
                }}
              ></CustomSelect>
            </div>
          )}
        </div>
        {/* <div className="mt-4 ">
          <CustomSelect
            required
            label={"Mode *"}
            name={"mode"}
            id={"mode"}
            title={"Select Mode"}
            options={modes}
            setOptions={setModes}
            value={addCampusForm.mode}
            onChange={(value) => {
              setAddCampusForm((current) => ({
                ...current,
                mode: value,
              }));
            }}
          ></CustomSelect>
        </div>
        <div className="mt-4 ">
          <CustomSelect
            label={"Gender accepted *"}
            name={"gender-accepted"}
            id={"gender-accepted"}
            title={"Select accepted gender(s)"}
            options={gender}
            setOptions={setGenders}
            value={campusForm.gender}
            onChange={(value) => {
              setCampusForm((current) => ({
                ...current,
                gender: value,
              }));
            }}
          ></CustomSelect>
        </div> */}
      </div>

      <p className=" mt-10 text-center">
        <Button
          disabled={submitBtnDisabled}
          className=""
          name="register"
          value="Register"
          text={"Submit"}
        />
      </p>
    </form>
  );
}

export default AddEditCampusForm;
