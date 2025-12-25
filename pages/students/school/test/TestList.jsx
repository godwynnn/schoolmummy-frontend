import { BookOpen, Calendar, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { submitRequest } from "../../../../utils/submitRequest";

import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import { formatDateTime } from "../../../../utils/DateTimeFormat";

const TestList = ({}) => {
  const navigate = useNavigate();
  const [tests, setTests] = useState([]);
  const { studentSchoolProfile, school } = useOutletContext();

  useEffect(() => {
    submitRequest({
      url: "/cbt/school/class/tests",
      method: "GET",
      params: {
        school_class_id: studentSchoolProfile.class_profile.school_class.id,
        school_id: studentSchoolProfile.class_profile.school.id,
      },
      onSuccess: (response) => {
        setTests(response.data);
      },

      onError: (res) => {
        setTests(false);
      },
    });
  }, []);

  return (
    <div className="p-2">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <p className="text-gray-600 text-sm sm:text-base">My Tests</p>
        </div>
      </div>

      {tests != null ? (
        tests.length ? (
          <div className="md:grid-cols-2 grid gap-2">
            {tests.map((test, i) => (
              <div key={test?.id} className="rounded-xl flex flex-col gap-4 border border-gray-200 p-4">

                <div onClick={() => {
                  !test.completed ? navigate(`${test?.id}/start`) : "";
                }}>
                  <div className="flex items-center mb-3">
                    <BookOpen className="w-8 h-8 text-teal-500 mr-3" />
                    <h3 className="text-lg font-semibold text-teal-700">
                      {test.subject?.name || "Untitled"}
                    </h3>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {test.description || "No description"}
                  </p>

                  <div className="flex items-center justify-between text-gray-500 text-sm">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDateTime(`${test.created_at}`)}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {test.duration}
                    </span>
                  </div>
                </div>

                <Button
                  to={`${test?.id}/start`}
                  
                  disabled={test.completed}
                  text={test.completed ? "completed" : "Start Test →"}
                />

              </div>
            ))}
          </div>
        ) : (
          <p>No tests for you at this time.</p>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};

export default TestList;
