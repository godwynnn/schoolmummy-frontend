import { MessageOutlined, Task, TaskAlt } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useStudentProfileContext } from "../../contexts/student/StudentContext";

export default function Classroom() {
  const { studentProfile } = useStudentProfileContext();

  return (
    <section className="md:p-5 p-2">
        <div className="container pb-3 ">
          <span className="text-sm font-semibold">E-Classroom</span>
        </div>
        <div>
          <div className="text-lg font-semibold">
            {studentProfile?.class.section.name} {studentProfile?.class.index}
          </div>
          <div className="text-xs text-gray-500">
            {studentProfile?.school.name}
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto mt-10">
          <Link
            to={"/student/classroom/assignments"}
            className={`relative p-4 rounded-2xl hover:scale-101 transition-transform duration-300 border bg-neutral-50 hover:bg-neutral-100 border-blue-200
            }`}
          >
            <p className="">
              {" "}
              <Task className="text-blue-600" />
            </p>
            <h3 className="text-lg font-semibold text-gray-800">Assignments</h3>
            <p className="text-gray-600 text-xs"></p>
          </Link>
          <Link
            to={"/student/classroom/chat"}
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
      
    </section>
  );
}
