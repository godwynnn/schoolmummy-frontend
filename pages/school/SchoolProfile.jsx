import { Delete, ImageUp, Pen, Settings2 } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import InfoCard from "../../components/InfoCard";
import { useSchoolsContext } from "../../contexts/business/schools/schoolsContext";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { ENDPOINT } from "../../utils/env";
import { submitRequest } from "../../utils/submitRequest";
import EditSchool from "./EditSchool";
import SetUpSchool from "./SetupSchool";
import UploadSchoolLogo from "./UploadSchoolLogo";

export default function SchoolProfile() {
  const { school, getSchool } = useOutletContext();
  const { setModalStatus } = useModalContext();
  const { setSchools } = useSchoolsContext();

  const { setIsLoading, isLoading } = useLoadingContext();

  const { setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate();
  const removeSchool = () => {
    submitRequest({
      url: "/academy/schools",
      data: {
        school_id: school.id,
      },
      method: "DELETE",
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success("School removed");
          setSchools(response.profiles)
          navigate(`/business/schools`);
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (response) => {
        toast.error(response.error);
      },
    });
  };

  return (
    <section className="">
      <div className="">
        <div>
          <span className="text-gray-500">School Profile</span>
        </div>
      </div>
      <div className="flex gap-5 flex-col">
        <div className="border-gray-100  border rounded-3xl p-5 flex flex-col gap-3 capitalize text-sm">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-sm text-gray-600">Profile</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Name:</p> <p>{school?.name}</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Motto:</p> <p>{school?.motto}</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Country:</p> <p>{school?.country}</p>
          </div>
          <div>
            <p className="font-semibold ">Logo:</p>{" "}
            <p className="flex flex-wrap gap-5 mt-5">
              {" "}
              <>
                <p className="flex gap-5 items-center">
                  <img
                    className="w-12 h-12 rounded-full "
                    src={ENDPOINT + school?.logo}
                  />
                  <Button
                    Icon={ImageUp}
                    className={
                      "bg-transparent border border-blue-600 rounded-lg text-sm  p-2 text-blue-600 hover:bg-blue-50"
                    }
                    text={`${school?.logo ? "Change Logo" : "Upload logo"}`}
                    onClick={() =>
                      setModalStatus(() => ({
                        isOpen: true,
                        content: (
                          <UploadSchoolLogo
                            getSchool={getSchool}
                            school={school}
                          />
                        ),
                        title: "Change School Logo",
                      }))
                    }
                  />
                </p>
              </>
            </p>
          </div>
          <div>
            <Button
              Icon={Pen}
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: <EditSchool getSchool={getSchool} school={school} />,
                  title: "Edit School Profile",
                }))
              }
              text={"Edit Profile"}
            />
          </div>
          {/* <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Gender Accepted:</p> <p>{school?.gender}</p>
        </div> */}
        </div>
        <div className="border-gray-100  border rounded-3xl p-5 flex flex-col gap-3 capitalize text-sm">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-sm text-gray-600">Preferences</p>
          </div>
          <div className="flex flex-wrap gap-5 ">
            <p className="font-semibold ">Session span:</p>{" "}
            <p>{school?.session_span} year</p>
          </div>
          <div className="flex flex-wrap gap-5 ">
            <p className="font-semibold ">Academic cycles per year:</p>{" "}
            <p>{school?.academic_cycles_per_year}</p>
          </div>
          <div className="flex flex-wrap gap-5 ">
            <p className="font-semibold ">Preferred class name:</p>{" "}
            <p>{school?.academic_class_name}</p>
          </div>
          <div className="flex flex-wrap gap-5 ">
            <p className="font-semibold ">Academic cycle type:</p>{" "}
            <p>{school?.academic_cycle_type}</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Delivery Mode:</p>{" "}
            <p>{school?.delivery_mode}</p>
          </div>

          <div>
            <Button
              Icon={Settings2}
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <SetUpSchool getSchool={getSchool} school={school} />
                  ),
                  title: "Edit School Preferences",
                }))
              }
              text={"Edit school preferences"}
            />
          </div>
        </div>

        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 mt-5 bg-gray-50">
          <div className="flex flex-wrap gap-5">
            <span className="font-semibold text-red-600">
              {" "}
              Remove <span className="text-gray-700"> {school?.name}</span>
            </span>
          </div>
          <InfoCard
            message={
              "Removing this school will remove all students' and teachers' profiles and other records that might be important"
            }
            status={"warning"}
          />
          <div className="flex flex-wrap mt-5">
            <Button
              onClick={() =>
                setConfirmStatus(() => ({
                  onAccept: removeSchool,
                  isOpen: true,
                  title: "Are you sure you want to remove this school?",
                  message: (
                    <p>
                      This school <strong>{school.name}</strong> will be
                      removed. Teachers' and students' profiles will also be
                      deleted. This action cannot be undone
                    </p>
                  ),
                  status: "danger",
                }))
              }
              color="red"
              icon={<Delete />}
              text={"Remove School"}
            ></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
