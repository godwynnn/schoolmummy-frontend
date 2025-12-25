import Button from "../../../components/Button";

function CampusSettings({ campus, school }) {
  return (
    <section className="text-sm">
      <div className="p-5 capitalize">
        <div>

        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-1">
          <p className="font-semibold text-lg">Profile</p>
        </div>

        <div className="flex flex-wrap gap-5 mt-3">
          <p className="font-semibold">Name:</p> <p>{campus?.name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Gender:</p> <p>{campus?.gender}</p>
        </div>
        <div className="flex flex-wrap gap-5 ">
          <p className="font-semibold ">Mode:</p> <p>{campus?.mode}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Sections:</p>{" "}
          <p>{campus?.sections?.map((section) => section.name).join(", ")}</p>
        </div>
        </div>
        <div className="mt-3">
          <Button
            to={`/business/schools/campus/edit/${school?.id}/${campus?.id}`}
            text={"Edit Profile"}
          />
        </div>
      </div>
   
    </section>
  );
}

export default CampusSettings;
