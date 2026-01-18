import Button from "../../../components/Button";

export default function Footer({ school }) {
  return (
    <footer className=" bg-gray-200 md:p-10 p-4">
      <div className=" px-6 py-16 space-y-10 bg-teal-700 p-4 rounded-xl">
        
        {/* Call to Action */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-lg font-semibold text-white">
              Want a school website like this?
            </h3>
            <p className="mt-1 text-sm text-gray-50">
              Schools can get a professional website like this for free —
              manage content, showcase facilities, and attract more parents.
            </p>
          </div>

          <Button
            text="Get Started"
            onClick={() => {
              window.location.href = "/auth/signup";
            }}
          />
        </div>

      </div>
    </footer>
  );
}
