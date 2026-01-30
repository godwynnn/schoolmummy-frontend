import { CheckCircleIcon } from "@heroicons/react/20/solid";
import {
  CheckCircle,
  CheckCircleOutline,
  CircleOutlined,
} from "@mui/icons-material";

function Plan({ children, currentPlan, planProp, selected, setSelected }) {
  return (
    <div
      className={` max-w-sm ${
        currentPlan?.name?.toLowerCase() == planProp?.name?.toLowerCase()
          ? "opacity-50 hover:cursor-not-allowed"
          : "hover:cursor-pointer "
      } ${
        selected?.name == planProp.name ? "lg:border-2 lg:border-blue-500" : ""
      } p-7 bg-gray-50 rounded-3xl relative`}
      onClick={() => {
        currentPlan?.name?.toLowerCase() == planProp?.name?.toLowerCase()
          ? false
          : setSelected(() => planProp);
      }}
    >
      <div className="flex justify-between items-center">
        <h5 className="text-xl font-medium flex gap-1 items-center">
          {planProp.name} {planProp.Icon && planProp.Icon}
        </h5>
        <div className="">
          {selected?.name == planProp.name ? (
            <CheckCircleIcon width={30} className="text-blue-500" />
          ) : (
            <CircleOutlined fontSize="medium" className="text-blue-500" />
          )}
        </div>
      </div>
      <div className="text-left mt-5">
        <div className="flex items-center text-gray-900 ">
          <span className="text-4xl font-semibold">NGN</span>
          <span className="text-4xl font-semibold">{planProp.price}</span>
          <span className="ms-1 text-xl font-normal text-gray-500 ">
            /month
          </span>
        </div>
      </div>
      {children}
      <ul
        role="list"
        className="space-y-3 mt-5 text-sm bg-blue-50 p-5 rounded-3xl"
      >
        {planProp.features
          ? planProp.features[0]?.map((feature, index) => (
              <li className="flex items-center" key={index}>
                <CheckCircle fontSize="10" className="text-blue-700" />
                <span className="ms-3">{feature}</span>
              </li>
            ))
          : false}
        {planProp.features
          ? planProp.features[1]?.map((feature, index) => (
              <li className="flex items-center" key={index}>
                <CheckCircleOutline fontSize="10" className="text-gray-700" />
                <span className="leading-tight text-gray-500  ms-3">
                  {feature}
                </span>
              </li>
            ))
          : false}
      </ul>
    </div>
  );
}

export default Plan;
