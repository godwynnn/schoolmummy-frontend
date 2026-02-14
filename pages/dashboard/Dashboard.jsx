import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CircularLoading from "../../components/CircularLoading";
import { submitRequest } from "../../utils/submitRequest";
import Discoveries from "../ai/components/Discoveries";
import SelectInterests from "../ai/components/SelectInterests";

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [userInterest, setUserInterest] = useState(null);

  useEffect(() => {
    fetchUserInterests();
  }, []);

  const fetchUserInterests = () => {
    submitRequest({
      url: "/ai/interests",
      method: "GET",
      onSuccess: (response) => {
        if (response.status === "success") {
          setUserInterest(response.data);
        }
        setIsLoading(false);
      },
      onError: () => {
        toast.error("Failed to load user interests");
        setIsLoading(false);
      },
    });
  };

  if (isLoading) return <CircularLoading />;

  const shouldShowSelectInterests =
    !userInterest ||
    (!userInterest.is_skipped &&
      (!userInterest.interests || userInterest.interests.length === 0));

  return shouldShowSelectInterests ? (
    <SelectInterests onCompleted={fetchUserInterests} />
  ) : (
    <Discoveries />
  );
}
