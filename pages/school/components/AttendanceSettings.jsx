// components/AttendanceSettings.jsx

import Button from "../../../components/Button";

export default function AttendanceSettings({ schoolId, campusId, campus }) {
  return (
        <div className="border-gray-100  border rounded-3xl p-5 flex flex-col gap-3 text-sm">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold text-sm ">
            Location
          </p>
        </div>
      <p>
        This campus is located at <span className="font-medium">{campus?.address}</span> .
      
      </p>
      <p className="text-sm text-gray-600 mt-1">
        Use the button below to update campus location.
      </p>
      <div className="mt-3">
        <Button
          to={`/business/schools/${schoolId}/campuses/set-location/${campusId}`}
          text="Update Location"
        />
      </div>
    </div>
  );
}
