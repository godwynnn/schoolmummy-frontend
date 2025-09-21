import { MessageOutlined, Task } from "@mui/icons-material";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import CircularLoading from "../../../components/CircularLoading";
import InfoCard from "../../../components/InfoCard";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export default function Classroom() {
  const params = useParams();
  const classId = params.clid;
  const [classroom, setClassroom] = useState(null);
  const {setIsLoading } = useLoadingContext();

  document.title = `${classroom?.name} - SchoolMummy`;

  useEffect(() => {
    submitRequest({
      url: "/classroom/classroom",
      method: "GET",
      params:{classroom_id:classId},
      setIsLoading,
      onSuccess: (response) => {
        setClassroom(() => response.classroom);
      },
      onError: (err) => {
        toastMessage("error", err?.error || "Failed to load classrooms");
      },
    });
  }, []);

  return (
    <section className="md:p-5 p-2">
      <div className="container pb-3 ">
        <span className="text-sm font-semibold">E-Classroom</span>
      </div>
      {classroom != null ? (
        <div className=" space-y-5">
          <div>
            <div className="text-lg font-semibold">
              {classroom?.name}
            </div>
            <div className="text-xs text-gray-500">{classroom?.school?.name}</div>
          </div>
          {!classroom?.school?.unpaid_invoices ? (
            <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto mt-10">
              <Link
                to={`/e-classrooms/assignments/${classroom?.id}`}
                className={`relative p-4 rounded-2xl hover:scale-101 transition-transform duration-300 border bg-neutral-50 hover:bg-neutral-100 border-blue-200
            }`}
              >
                <p className="">
                  {" "}
                  <Task className="text-blue-600" />
                </p>
                <h3 className="text-lg font-semibold text-gray-800">
                  Assignments
                </h3>
                <p className="text-gray-600 text-xs"></p>
              </Link>
              <Link
                to={`/e-classrooms/chat/${classroom?.id}`}
                className={`relative p-4 rounded-2xl hover:scale-101 transition-transform duration-300 border bg-neutral-50 hover:bg-neutral-100 border-green-200
            }`}
              >
                <p className="">
                  {" "}
                  <MessageOutlined className="text-green-600" />
                </p>
                <h3 className="text-lg font-semibold text-gray-800">Chat</h3>
                <p className="text-gray-600 text-xs"></p>
              </Link>
            </div>
          ) : (
            <div>
              <InfoCard
                status={"warning"}
                message={
                  "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
                }
              />
            </div>
          )}
        </div>
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}
