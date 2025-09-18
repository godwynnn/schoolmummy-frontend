import React, { useState } from "react";
import { submitRequest } from "../utils/submitRequest";
import { useSnackBarContext } from "../contexts/SnackBarContext";
import Button from "../components/Button";
import Input from "../components/Input";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useNavigate } from "react-router-dom";

const FeedbackForm = () => {
  const [feedbackType, setFeedbackType] = useState("thought");
  const [message, setMessage] = useState("");
  const {isLoading, setIsLoading }= useLoadingContext();
  const [success, setSuccess] = useState(false);
  const { setSnackBarContext } = useSnackBarContext();
  const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();

    await submitRequest({
      url: "/academy/feedback",
      method: "POST",
      data: { message },
      asJson: true,
      setIsLoading: setIsLoading,
      onSuccess: () => {
        setSnackBarContext(() => ({
          isOpen: true,
          message: "Your feedback was received. Thank you!",
        }));
        navigate('/dashboard')

      },
      onError: (err) => {
        console.error("Feedback error:", err);
      },
    });
  };
document.title = 'Feedback - SchoolMummy'
  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded-xl p-6 text-center mt-10">
      <h2 className="text-2xl font-bold text-teal-600 mb-4">
        We Value Your Feedback
      </h2>
      <form onSubmit={handleSubmit}>
        <Input
          id={"feedback"}
          name={"feedback"}
          value={message}
          label={"Your thoughts"}
          type={"textarea"}
          onChange={(value) => setMessage(() => value)}
          placeholder="Share your thoughts, ideas, or bug reports..."
          required
        />

        {/* Submit Button */}
        <div className="mt-5">
          <Button
            text={"Submit Feedback"}
            type="submit"
            disabled={isLoading}
          />
        </div>
      </form>
    </div>
  );
};

export default FeedbackForm;
