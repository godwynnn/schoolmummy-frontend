import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import { City, Country, State } from "country-state-city";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";

import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { submitRequest } from "../../../utils/submitRequest";

function AddChild({ setChildren, setModalStatus, setMode = null }) {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    date_of_birth: "",
    phone_number: "",
    countryData: null,
    stateData: null,
    cityData: null,
    description: "",
    reside: true,
  });

  const [submitLoading, setSubmitLoading] = useState(false);

  /* -------------------- DATASETS -------------------- */
  const countries = useMemo(
    () =>
      Country.getAllCountries().map((c) => ({
        title: c.name,
        value: c.isoCode,
        raw: c,
      })),
    [],
  );

  console.log(countries);
  const states = useMemo(() => {
    if (!form.countryData) return [];
    return State.getStatesOfCountry(form.countryData).map((s) => ({
      title: s.name,
      value: s.isoCode,
      raw: s,
    }));
  }, [form.countryData]);

  const cities = useMemo(() => {
    if (!form.countryData || !form.stateData) return [];
    return City.getCitiesOfState(form.countryData, form.stateData).map((c) => ({
      title: c.name,
      value: c.name,
      raw: c,
    }));
  }, [form.countryData, form.stateData]);

  /* -------------------- SUBMIT -------------------- */
  const sendChildData = (e) => {
    e.preventDefault();
    setSubmitLoading(true);

    submitRequest({
      url: "/parent/create-child",
      method: "POST",
      data: form,
      onSuccess: (res) => {
        setChildren((prev) => [...prev, res?.data]);
        setSubmitLoading(false);

        if (setMode) {
          setMode("existing");
        } else {
          setModalStatus({ isOpen: false });
        }

        toast(
          "Child successfully created. Kindly check your mail for credentials.",
        );
      },
      onError: () => {
        toast("Invalid");
        setSubmitLoading(false);
      },
    });
  };

  return (
    <div className="p-6 bg-white shadow-lg rounded-2xl max-w-3xl mx-auto mt-6">
      <form onSubmit={sendChildData} className="space-y-4" autoComplete="off">
        <Input
          label="First Name"
          value={form.first_name}
          onChange={(v) => setForm((p) => ({ ...p, first_name: v }))}
          required
        />

        <Input
          label="Last Name"
          value={form.last_name}
          onChange={(v) => setForm((p) => ({ ...p, last_name: v }))}
          required
        />

        <Input
          label="Phone"
          value={form.phone_number}
          onChange={(v) => setForm((p) => ({ ...p, phone_number: v }))}
          required
        />

        <Input
          label="Date of Birth"
          type="date"
          value={form.date_of_birth}
          onChange={(v) => setForm((p) => ({ ...p, date_of_birth: v }))}
          required
        />

        <FormControlLabel
          control={
            <Switch
              checked={form.reside}
              onChange={(e) =>
                setForm((p) => ({ ...p, reside: e.target.checked }))
              }
            />
          }
          label="This kid resides with you?"
          className="text-gray-500 text-sm"
        />

        {!form.reside && (
          <>
            <p className="text-gray-500 text-sm font-medium">
              Child Residence Location
            </p>

            <CustomSelect
              label="Country"
              placeholder="Select country"
              options={countries}
              value={form.countryData}
              onChange={(opt) =>
                setForm((p) => ({
                  ...p,
                  countryData: opt,
                  stateData: null,
                  cityData: null,
                }))
              }
            />

            <CustomSelect
              label="State"
              placeholder="Select state"
              options={states}
              disabled={!form.countryData}
              value={form.stateData}
              onChange={(opt) =>
                setForm((p) => ({
                  ...p,
                  stateData: opt,
                  cityData: null,
                }))
              }
            />

            <CustomSelect
              label="City"
              placeholder="Select city"
              options={cities}
              disabled={!form.stateData}
              value={form.cityData}
              onChange={(opt) => setForm((p) => ({ ...p, cityData: opt }))}
              required
            />
          </>
        )}

        <div className="flex justify-center pt-4">
          {!submitLoading ? (
            <Button
              type="submit"
              text="Submit"
              className="px-5 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700"
            />
          ) : (
            <CircularLoading />
          )}
        </div>

        {setMode && (
          <p
            onClick={() => setMode("existing")}
            className="text-xs cursor-pointer text-center font-semibold text-teal-700 hover:text-teal-500"
          >
            Child already exists?
          </p>
        )}
      </form>
    </div>
  );
}

export default AddChild;
