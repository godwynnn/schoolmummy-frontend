// components/AttendanceSettings.jsx

import Button from "../../../components/Button";
import { useModalContext } from "../../../contexts/ModalContext";
import SetSchoolLocation from "../SetSchoolLocation";

export default function SchoolLocation({ school, getSchool }) {
  const { setModalStatus } = useModalContext();

  return (
    <div className="flex flex-col gap-3 text-sm">
      <p>
        Your School is located at{" "}
        <span className="font-medium">{school?.address}</span> .
      </p>
      <p className="text-sm text-gray-600 mt-1">
        Use the button below to update location.
      </p>
      <div className="mt-3">
        <Button
          onClick={() => {
            setModalStatus({
              isOpen: true,
              content: (
                <SetSchoolLocation school={school} getSchool={getSchool} />
              ),
              title: "Update School Location",
            });
          }}
          text="Update Location"
        />
      </div>
    </div>
  );
}
