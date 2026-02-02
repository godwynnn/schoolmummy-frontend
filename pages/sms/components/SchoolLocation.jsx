// components/AttendanceSettings.jsx

import Button from "../../../components/Button";
import { useModalContext } from "../../../contexts/ModalContext";
import SetSchoolLocation from "../SetSchoolLocation";

export default function SchoolLocation({ school, getSchool }) {
  const { setModalStatus } = useModalContext();

  return (
    <div className="flex flex-col gap-3 text-sm max-w-md">
      {/* Help / Subheading */}
      <div className="mb-1">
        <p className="text-xs text-gray-600">
          We use your school’s location to ensure attendance is marked only when
          students and staff are within the school premises, and to correctly
          identify your school when searching for nearby schools.
        </p>
      </div>

      <p>
        Your school is geo-located at{" "}
        <span className="font-medium">{school?.address}</span>.
      </p>

      <p className="text-gray-600">
        Use the button below to update the location if it is incorrect or has
        changed.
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
