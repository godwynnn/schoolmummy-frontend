import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Link from "../../components/LinkButton";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { useSchoolProfilesContext } from "../../contexts/student/SchoolsContext";
import { useParams } from "react-router-dom";

function Apply() {
  const { user, setUser } = useUserContext();
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;

  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
    }
  }, [schools]);


  const [applyForm, setApplyForm] = useState({
    campus: "",
    class: "",
    school: school?.id,
    report_card: "",
    passport: "",
    user: user?.id,
  });

  const payment = { status: "success" };
  return (
    <section className="">
      <div className="container border-b border-b-gray-200 pb-3 mb-10">
        <p className="text-lg">Apply</p>
      </div>
      {payment?.status == "success" ? (
        <div className="container">
          <div className="flex items-center flex-col">
            <div
              className="border-gray-300 border p-4 rounded-2xl"
              style={{
                maxWidth: "550px",
              }}
            >
              <p className="text-center text-2xl font-semibold mt-5">
                Application form
              </p>

              <div className="mt-2 p-4  text-center text-sm">
                <p>
                  Hi<b> {user.first_name},</b> the journey begins here. We are
                  glad you are here! Fill out the form below to get started
                </p>
              </div>

              <div className="mt-4 p-3">
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                >
                  <div className="row">
                    <div className="col-xl-12 mt-2">
                      <div className="woocommerce-form-row  woocommerce-form-row--wide form-row form-row-wide">
                        <Input
                          type="hidden"
                          className="form-control"
                          name="level"
                          value="next_level.id"
                        />
                      </div>
                    </div>
                    <div className="col-xl-12 mt-4 ">
                      <CustomSelect
                        label={"Campus"}
                        name={"campus"}
                        id={"campus"}
                        title={"Select Campus"}
                        onChange={(value) => {
                          setApplyForm((current) => ({
                            ...current,
                            campus: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="col-xl-12 mt-4 ">
                      <CustomSelect
                        label={"Class applied for"}
                        name={"class"}
                        id={"class"}
                        title={"Select class"}
                        onChange={(value) => {
                          setApplyForm((current) => ({
                            ...current,
                            class: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="file"
                        label={"Upload passport photograph"}
                        className="form-control "
                        name="passport_photograph"
                        required
                        placeholder="Upload passport"
                      />
                    </div>
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="file"
                        label={"Upload your last term report card"}
                        className="form-control "
                        name="last_report_card"
                        required
                        placeholder="Upload report"
                      />
                    </div>
                  </div>

                  <p className=" mt-10 text-center">
                    <Button
                      type="submit"
                      className=""
                      name="register"
                      value="Register"
                      text={"Submit"}
                    />
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border p-10 text-center">
          <p className="uk-text-large uk-text-bold">
            Hi <b>{user.first_name}</b>,
          </p>
          <p className="">
            You can proceed to make payment of
            <b>₦payment.amount|floatformat:2|intcomma </b> for{" "}
            <b>payment.purpose</b>
          </p>

          <div className="text-center mt-10">
            <Link
              to={"/make-payment"}
              className={"w-max"}
              text={"Proceed"}
            ></Link>
          </div>
        </div>
      )}
    </section>
  );
}

export default Apply;
