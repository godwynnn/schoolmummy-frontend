// components/AttendanceSettings.jsx

import Button from "../../../components/Button";

export default function AttendanceSettings({ schoolId, campusId, campus }) {
  return (
    <div className="mt-5">
      <p className="font-medium mb-2">Location</p>
      <p>
        This campus is located at{" "}
        <strong>Longitude:</strong> {campus?.longitude},{" "}
        <strong>Latitude:</strong> {campus?.latitude}
      </p>
      <p className="text-sm text-gray-600 mt-1">
        Use the button below to update campus location.
      </p>
      <div className="mt-3">
        <Button
          to={`/schools/campus/set-location/${schoolId}/${campusId}`}
          text="Update Location"
        />
      </div>
    </div>
  );
}
