import { Delete, Pen, Settings2 } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router-dom";

import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomHorizontalTab from "../../components/CustomHorizontalTab";
import InfoCard from "../../components/InfoCard";

import { submitRequest } from "../../utils/submitRequest";

import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolsContext } from "../../contexts/sms/schools/schoolsContext";

import EditSchool from "./EditSchool";
import SetUpSchool from "./SetupSchool";
import SchoolLocation from "./components/SchoolLocation";

export default function SchoolSettings() {
  const { school, getSchool } = useOutletContext();
  const navigate = useNavigate();

  const { setModalStatus } = useModalContext();
  const { setConfirmStatus } = useConfirmContext();
  const { setIsLoading } = useLoadingContext();
  const { setSchools } = useSchoolsContext();

  if (!school) return <CircularLoading />;

  /* ---------------- Actions ---------------- */

  const removeSchool = () => {
    setIsLoading(true);

    submitRequest({
      url: "/academy/schools",
      method: "DELETE",
      data: { school_id: school.id },
      onSuccess: (res) => {
        if (res.status === "success") {
          toast.success("School removed successfully");
          setSchools(res.profiles);
          navigate("/sms/schools");
        } else {
          toast.error(res.error || "Failed to remove school");
        }
      },
      onError: (err) => toast.error(err?.error || "Failed to remove school"),
      onFinally: () => setIsLoading(false),
    });
  };

  /* ---------------- Tabs ---------------- */

  const tools = [
    {
      label: "Profile",
      value: "profile",
      content: (
        <div className="p-4 space-y-3 text-sm">
          <InfoRow label="Name" value={school.name} />
          <InfoRow label="Motto" value={school.motto} />
          <InfoRow label="Address" value={school.address} />
          <InfoRow label="Country" value={school.country} />

          <Button
            Icon={Pen}
            text="Edit Profile"
            onClick={() =>
              setModalStatus({
                isOpen: true,
                title: "Edit School Profile",
                content: <EditSchool school={school} getSchool={getSchool} />,
              })
            }
          />
        </div>
      ),
    },

    {
      label: "Preferences",
      value: "preferences",
      content: (
        <div className="p-4 space-y-3 text-sm">
          <InfoRow label="Session span" value={`${school.session_span} year`} />
          <InfoRow
            label="Academic cycles per year"
            value={school.academic_cycles_per_year}
          />
          <InfoRow
            label="Preferred class name"
            value={school.academic_class_name}
          />
          <InfoRow
            label="Academic cycle type"
            value={school.academic_cycle_type}
          />
          <InfoRow label="Delivery mode" value={school.delivery_mode} />

          <Button
            Icon={Settings2}
            text="Edit Preferences"
            onClick={() =>
              setModalStatus({
                isOpen: true,
                title: "Edit School Preferences",
                content: <SetUpSchool school={school} getSchool={getSchool} />,
              })
            }
          />
        </div>
      ),
    },
    {
      label: "Geo-Location",
      value: "location",
      content: <SchoolLocation school={school} getSchool={getSchool} />,
    },

    {
      label: "Danger Zone",
      value: "danger",
      content: (
        <div className="p-4 space-y-4">
          <p className="font-semibold text-red-600">
            Remove <span className="text-gray-700">{school.name}</span>
          </p>

          <InfoCard
            status="warning"
            message="Removing this school will permanently delete all students, teachers, and related records."
          />

          <Button
            color="red"
            icon={<Delete />}
            text="Remove School"
            onClick={() =>
              setConfirmStatus({
                isOpen: true,
                status: "danger",
                title: "Remove this school?",
                message: (
                  <p>
                    <strong>{school.name}</strong> and all associated records
                    will be permanently deleted. This action cannot be undone.
                  </p>
                ),
                onAccept: removeSchool,
              })
            }
          />
        </div>
      ),
    },
  ];

  return (
    <CustomHorizontalTab
      title="School Settings"
      tools={tools}
      defaultTab="profile"
    />
  );
}

/* ---------------- Small helper ---------------- */

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-wrap gap-4">
      <p className="font-semibold">{label}:</p>
      <p>{value || "-"}</p>
    </div>
  );
}
