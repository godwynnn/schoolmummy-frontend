import { Html5Qrcode } from "html5-qrcode";
import { QrCode } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../../components/Button";
import CustomSelect from "../../../../../components/CustomSelect";
import { useLoadingContext } from "../../../../../contexts/LoadingContext";
import { submitRequest } from "../../../../../utils/submitRequest";

function MarkAttendance({ setAttendances, classProfile }) {
  const { setIsLoading } = useLoadingContext();
  const scannerRef = useRef(null);

  const [studentsList, setStudentsList] = useState([]);
  const [studentProfiles, setStudentProfiles] = useState([]);
  const [scannerActive, setScannerActive] = useState(false);

  const absenceReasons = [
    { value: "illness", title: "Illness" },
    { value: "medical appointment", title: "Medical Appointment" },
    { value: "family emergency", title: "Family Emergency" },
    { value: "bereavement", title: "Bereavement" },
    { value: "religious observance", title: "Religious Observance" },
    { value: "school related activity", title: "School-Related Activity" },
    { value: "transportation issue", title: "Transportation Challenges" },
    { value: "weather conditions", title: "Severe Weather Conditions" },
    { value: "personal reason", title: "Personal / Family Matter" },
    { value: "approved leave", title: "Approved Leave" },
    { value: "late arrival", title: "Late Arrival" },
    { value: "other", title: "Other (Specify)" },
  ];

  const [form, setForm] = useState({
    school: classProfile.school.id,
    campus: classProfile.campus?.id || null,
    user: "",
    status: "",
    absence_reason: "",
    school_class: classProfile.school_class.id,
    qr_payload: null,
  });

  const [btnDisabled, setBtnDisabled] = useState(true);

  /* ----------------------------------
     Fetch students
  -----------------------------------*/
  useEffect(() => {
    submitRequest({
      url: "/teacher/school/class/students",
      method: "GET",
      params: {
        school_id: classProfile.school.id,
        campus_id: classProfile.campus?.id || "",
        school_class_id: classProfile.school_class.id,
      },
      onSuccess: (res) => {
        if (res.status === "success") {
          setStudentProfiles(res.profiles);
        }
      },
    });
  }, []);

  useEffect(() => {
    if (studentProfiles.length > 0) {
      setStudentsList(
        studentProfiles.map((s) => ({
          value: s.user.public_id,
          title: `${s.user.first_name} ${s.user.last_name}`,
        }))
      );
    }
  }, [studentProfiles]);

  /* ----------------------------------
     Form validation
  -----------------------------------*/
  useEffect(() => {
    const invalid =
      !form.user ||
      !form.status ||
      (form.status === "absent" && !form.absence_reason);
    setBtnDisabled(invalid);
  }, [form]);

  /* ----------------------------------
     Submit attendance
  -----------------------------------*/
  const submitAttendance = (payload) => {
    submitRequest({
      url: "/attendance/class",
      method: "POST",
      data: payload,
      setIsLoading,
      onSuccess: (res) => {
        if (res.status === "success") {
          toast.success("Attendance marked successfully");
          setAttendances(res.attendances);

          setForm((prev) => ({
            ...prev,
            user: "",
            status: "",
            absence_reason: "",
            qr_payload: null,
          }));
        } else {
          toast.error(res.error || "Failed to mark attendance");
        }
      },
      onError: (err) => toast.error(err.error),
    });
  };

  /* ----------------------------------
     Continuous QR Scanner
  -----------------------------------*/
  useEffect(() => {
    if (!scannerActive) return;

    const scanner = new Html5Qrcode("qr-reader");
    scannerRef.current = scanner;

    const recentlyScanned = new Set();

    const removeFromRecentlyScanned = (qr) => {
      setTimeout(() => recentlyScanned.delete(qr), 3000); // 3 sec cooldown
    };

    scanner
      .start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 250 },
        (decodedText) => {
          if (recentlyScanned.has(decodedText)) return;
          recentlyScanned.add(decodedText);
          removeFromRecentlyScanned(decodedText);

          const payload = {
            ...form,
            user: decodedText,
            status: "present",
            qr_payload: decodedText,
          };

          submitAttendance(payload);
        },
        () => {}
      )
      .catch(() => {
        toast.error("Unable to access camera");
        setScannerActive(false);
      });

    return () => {
      scanner
        .stop()
        .then(() => scanner.clear())
        .catch(() => {});
    };
  }, [scannerActive]);

  /* ----------------------------------
     Manual submit
  -----------------------------------*/
  const handleSubmit = (e) => {
    e.preventDefault();
    submitAttendance(form);
  };

  return (
    <form className="bg-white rounded-lg p-4 space-y-4" onSubmit={handleSubmit}>
          <div className="flex space-x-3 rtl:space-x-reverse">
        <Button
          type="button"
          Icon={QrCode}
          variant="outline"
          text={scannerActive ? "Scanning..." : "Scan QRCode"}
          onClick={() => setScannerActive((prev) => !prev)}
        />
        {scannerActive && (
          <Button
            type="button"
            variant="outline"
            text="Stop Scanner"
            onClick={() => setScannerActive(false)}
          />
        )}
      </div>

      {scannerActive && (
        <div
          id="qr-reader"
          className="w-full max-w-sm mx-auto mt-3 border rounded-lg"
        />
      )}
      <CustomSelect
        searchable
        label="Search Students"
        value={form.user}
        options={studentsList}
        onChange={(value) => setForm((prev) => ({ ...prev, user: value }))}
      />

      <CustomSelect
        label="Status"
        value={form.status}
        options={[
          { value: "present", title: "Present" },
          { value: "absent", title: "Absent" },
        ]}
        onChange={(value) =>
          setForm((prev) => ({
            ...prev,
            status: value,
            absence_reason: value === "absent" ? prev.absence_reason : "",
          }))
        }
      />

      {form.status === "absent" && (
        <CustomSelect
          label="Reason for Absence"
          placeholder="e.g. Sick, Family emergency"
          value={form.absence_reason}
          options={absenceReasons}
          onChange={(value) =>
            setForm((prev) => ({ ...prev, absence_reason: value }))
          }
        />
      )}



      <div className="pt-5 border-t">
        <Button type="submit" text="Save Attendance" disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default MarkAttendance;
