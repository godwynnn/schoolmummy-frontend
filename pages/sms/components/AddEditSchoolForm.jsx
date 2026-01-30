import { getData } from "country-list";
import { useEffect, useState } from "react";
import ReactCountryFlag from "react-country-flag";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";

function AddEditSchoolForm({ onSubmit, setSchoolForm, schoolForm, school }) {
  const countries = Object.entries(getData()).map(([code, country]) => ({
    value: country.name,
    node: (
      <ReactCountryFlag
        countryCode={country.code}
        svg
        style={{ marginRight: 8 }}
      />
    ),
    title: country.name,
  }));
  const [btnDisabled, setBtnStatus] = useState(true);
  const { isLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(schoolForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "") {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [schoolForm]);

  return (
    <form
      method="post"
      id="application-form"
      encType="multipart/form-data"
      className="register"
      onSubmit={onSubmit}
    >
      <div className="">
        <div className=" mt-4 ">
          <Input
            type="text"
            label={"School Name"}
            className=""
            name="school-name"
            value={schoolForm.name}
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                name: value,
              }));
            }}
          />
        </div>
        <div className=" mt-4 ">
          <Input
            type="text"
            label={"School Motto"}
            value={schoolForm.motto}
            className=""
            name="school-motto"
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                motto: value,
              }));
            }}
          />
        </div>
        <div className=" mt-4 ">
          <Input
            type="text"
            label={"School Location"}
            value={schoolForm?.location}
            className=""
            name="school-location"
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                location: value,
              }));
            }}
          />
        </div>

        <div className=" mt-4 ">
          <CustomSelect
            label={"Country"}
            name={"country"}
            id={"country"}
            title={"Select country"}
            selected={schoolForm?.country}
            value={schoolForm?.country}
            options={countries}
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                country: value,
              }));
            }}
          ></CustomSelect>
        </div>
      </div>

      <p className=" mt-10 text-center">
        <Button
          // className=""
          disabled={btnDisabled || isLoading}
          variant={"filled"}
          text={"Save and proceed"}
        />
      </p>
    </form>
  );
}

export default AddEditSchoolForm;
