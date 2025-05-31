import { CheckCircleIcon } from "@heroicons/react/20/solid";
import {
  CheckCircle,
  CheckCircleOutline,
  CircleOutlined,
} from "@mui/icons-material";

function Plan({children, plan, selected, setSelected }) {



  return (
    <div
      className={`${
        selected?.name ==plan.name ? "lg:border-2 lg:border-blue-500" : ""
      } w-full md:w-[48%]  lg:w-[30%] xl:w-[25%] p-7 bg-gray-50 rounded-3xl hover:cursor-pointer relative`}
      onClick={() => {
        setSelected(() => plan);
      }}
    >
      <div className="flex justify-between items-center">
        <h5 className="text-xl font-medium">{plan.name}</h5>
        <div className="">
          {selected?.name == plan.name ? (
            <CheckCircleIcon width={30} className="text-blue-500" />
          ) : (
            <CircleOutlined fontSize="medium" className="text-blue-500" />
          )}
        </div>
      </div>
      <div className="text-left mt-5">
        <div className="flex items-center text-gray-900 ">
          <span className="text-4xl font-semibold">NGN</span>
          <span className="text-4xl font-semibold">{plan.price}</span>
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
        {plan.features
          ? plan.features[0]?.map((feature, index) => (
              <li className="flex items-center" key={index}>
                <CheckCircle fontSize="10" className="text-blue-700" />
                <span className="ms-3">{feature}</span>
              </li>
            ))
          : false}
        {plan.features
          ? plan.features[1]?.map((feature, index) => (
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
