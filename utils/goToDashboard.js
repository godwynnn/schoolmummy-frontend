

const goToDashboard = (user) => {
  if (!user.is_active) navigate("/verify_email");
  else if (user.is_student) navigate("/student/home");
  else if (user.is_teacher) navigate("/teacher/dashboard");
  else if (user.is_owner) navigate("/teacher/dashboard");
  else {
    navigate("/auth/choose-profile");
  }
};

export default goToDashboard;
