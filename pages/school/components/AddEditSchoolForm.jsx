import { getData } from "country-list";
import { useEffect, useState } from "react";
import ReactCountryFlag from "react-country-flag";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import InputFileUpload from "../../../components/InputFileUpload";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { ENDPOINT } from "../../../utils/env";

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
  const academic_cycle_types = [
    {
      value: "term",
      title: "Term",
    },
    {
      value: "semester",
      title: "Semester",
    },
  ];
  const academic_class_names = [
    {
      value: "class",
      title: "Class (e.g Primary 1)",
    },
    {
      value: "grade",
      title: "Grade (e.g Grade 1)",
    },
    {
      value: "class",
      title: "class (e.g class 100)",
    },
  ];

  const session_spans = [
    {
      title: "Cross year (e.g 2024/2025)",
      value: "cross",
    },
    {
      title: "Same year",
      value: "same",
    },
  ];

  const categories = [
    {
      value: "basic",
      title: "Basic Education (Nursery - Secondary)",
    },
    {
      value: "university",
      title: "University",
    },
    {
      value: "polytechnic",
      title: "Polytechnic",
    },
    {
      value: "college",
      title: "College",
    },
    {
      value: "other",
      title: "Other",
    },
  ];

  const delivery_modes = [
    {
      value: "onsite",
      title: "Onsite",
    },
    {
      value: "online",
      title: "Online",
    },
    {
      value: "hybrid",
      title: "Hybrid",
    },
  ];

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
            required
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
            required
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
            required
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
            required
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
        <div className="mt-4 ">
          <CustomSelect
            searchable={true}
            required
            label={"Category"}
            name={"category"}
            id={"category"}
            title={"Select Category"}
            options={categories}
            selected={schoolForm?.category}
            value={schoolForm.category}
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                category: value,
              }));
            }}
          ></CustomSelect>
        </div>
        <div className="mt-4 ">
          <CustomSelect
            required
            label={"Delivery mode"}
            name={"delivery_mode"}
            id={"delivery_mode"}
            title={"Select mode"}
            options={delivery_modes}
            selected={schoolForm?.delivery_mode}
            value={schoolForm.delivery_mode}
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                delivery_mode: value,
              }));
            }}
          ></CustomSelect>
        </div>
        <div className="mt-4 ">
          <CustomSelect
            required
            label={"Preferred hierachy name"}
            name={"academic_class_name"}
            id={"academic_class_name"}
            title={"Select hierachy name"}
            options={academic_class_names}
            value={schoolForm.academic_class_name}
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                academic_class_name: value,
              }));
            }}
          ></CustomSelect>
        </div>
        <div className="mt-4 ">
          <CustomSelect
            required
            label={"Academic cycle type"}
            name={"academic_cycle_type"}
            id={"academic_cycle_type"}
            selected={schoolForm?.academic_cycle_type}
            title={"Select calendar type"}
            options={academic_cycle_types}
            value={schoolForm.academic_cycle_type}
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                academic_cycle_type: value,
              }));
            }}
          ></CustomSelect>
        </div>
        <div className=" mt-4 ">
          <Input
            type="number"
            label={"Academic cycles per year"}
            value={schoolForm.academic_cycles_per_year}
            className=""
            name="academic_cycles_per_year"
            required
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                academic_cycles_per_year: value,
              }));
            }}
          />
        </div>
        <div className=" mt-4 ">
          <Input
            type="number"
            label={"Academic cycles per year"}
            value={schoolForm.academic_cycles_per_year}
            className=""
            name="academic_cycles_per_year"
            required
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                academic_cycles_per_year: value,
              }));
            }}
          />
        </div>

        <div className="mt-4 ">
          <CustomSelect
            required
            label={"Session span"}
            name={"session_span"}
            id={"session_span"}
            selected={schoolForm?.session_span}
            title={"Select session span"}
            options={session_spans}
            value={schoolForm.session_span}
            onChange={(value) => {
              setSchoolForm((current) => ({
                ...current,
                session_span: value,
              }));
            }}
          ></CustomSelect>
        </div>
        <div className="flex flex-col items-center justify-center mt-10">
          {school?.logo && (
            <>
              <img className="h-20" src={`${ENDPOINT + school?.logo}`} />
              <p className="text-sm text-gray-600">Current</p>
            </>
          )}

          <div className="mt-4 ">
            <InputFileUpload
              placeholder="Select Logo"
              accept={".jpg,.png"}
              onChange={(file) =>
                setSchoolForm((current) => ({
                  ...current,
                  logo: file,
                }))
              }
            />
          </div>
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
