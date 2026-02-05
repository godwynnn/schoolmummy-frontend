import Button from "../../components/Button";

function Job() {
  return (
    <div className="bg-gradient-to-br from-green-100 to-white min-h-screen flex items-center justify-center p-4">
      <div className="max-w-3xl w-full p-10 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to SchoolMummy
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Whether you're a passionate teacher seeking opportunities or a school
          owner looking to hire talent, you've come to the right place.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Button className={"bg-sky-400"} text={"Hire Me"} to={"/job/list"} />
          <Button
            className={"bg-sky-400"}
            text={"Hire Teacher"}
            to={"/job/hire"}
          />
        </div>
      </div>
    </div>
  );
}

export default Job;
