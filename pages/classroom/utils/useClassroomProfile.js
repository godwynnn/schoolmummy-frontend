// hooks/useClassroomProfile.js
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { submitRequest } from "../../../utils/submitRequest";

export default function useClassroomProfile(classId) {
  const [profile, setProfile] = useState(null);
  const [classroom, setClassroom] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch classroom
  const loadClassroom = () => {
    submitRequest({
      url: "/classroom/classroom",
      method: "GET",
      params: { classroom_id: classId },
      onSuccess: (res) => setClassroom(res.classroom),
      onError: (err) =>
        toast.error(err?.error || "Failed to load classroom"),
    });
  };

  // Fetch profile
  const loadProfile = () => {
    submitRequest({
      url: "/classroom/profile",
      method: "GET",
      params: { classroom_id: classId },
      onSuccess: (res) => setProfile(res.profile),
      onError: (err) => toast.error(err?.error || "Profile not found"),
      setIsLoading: setLoading,
    });
  };

  useEffect(() => {
    loadClassroom();
    loadProfile();
  }, [classId]);

  return {
    loading,
    profile,
    classroom,
    reloadProfile: loadProfile,
  };
}
