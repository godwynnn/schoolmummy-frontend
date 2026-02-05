import {
  BuildingOfficeIcon,
  HomeIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { ComputerRounded, SchoolOutlined } from "@mui/icons-material";
import { Link } from "react-router-dom";

function Menu() {
  return (
    <>
      <li className="">
        <Link
          to={"sms/sms/schools/dashboard"}
          className="flex-col flex justify-items-center items-center hover:bg-sky-100 rounded-2xl p-3"
          href=""
        >
          <HomeIcon width={20} color="black" />
          <span className="text-sm">Dashboard</span>{" "}
        </Link>
      </li>
      <li className="">
        <Link
          to={"sms/sms/schools/schools"}
          className="flex-col flex justify-items-center items-center hover:bg-sky-100 rounded-2xl p-3"
          href=""
        >
          <BuildingOfficeIcon width={20} color="black"></BuildingOfficeIcon>
          <span className="text-sm">Schools</span>{" "}
        </Link>
      </li>
      <li className="">
        <Link
          to={"/comingsoon"}
          className="flex-col flex justify-items-center items-center hover:bg-sky-100 rounded-2xl p-3"
          href=""
        >
          <ComputerRounded width={20} color="black"></ComputerRounded>
          <span className="text-sm">CBT</span>{" "}
        </Link>
      </li>
      <li className="">
        <Link
          className="flex-col flex justify-items-center items-center hover:bg-sky-100 rounded-2xl p-3"
          to="/student/admission"
        >
          <SchoolOutlined width={20} color="black"></SchoolOutlined>
          <span className="text-sm">Admission</span>{" "}
        </Link>
      </li>

      <li className="">
        <Link
          className="flex-col flex justify-items-center items-center hover:bg-sky-100 rounded-2xl p-3"
          to={"/comingsoon"}
        >
          <UsersIcon width={20} color="black"></UsersIcon>
          <span className="text-sm">Classrooms</span>{" "}
        </Link>
      </li>
      <li className="">
        <Link
          className="flex-col flex justify-items-center items-center hover:bg-orange-100 rounded-2xl p-3"
          to={"/comingsoon"}
        >
          <img src="/images/gemini.PNG" className="w-15" alt="" />
          <span className="text-sm">AI</span>{" "}
        </Link>
      </li>
    </>
  );
}

export default Menu;
