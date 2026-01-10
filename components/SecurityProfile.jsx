import Button from "./Button";

function SecurityProfile({user}) {
  return (
    <div className="w-full">

    <div className="flex flex-col gap-3 capitalize mt-5">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold">
              security
            </p>
          </div>
<div className="p-3">

      <div className="">
        <p className="flex flex-col gap-2">
          <span className="font-semibold"> Password</span> <span>*******</span>
        </p>
          <Button
            to={`/account/profile/password/change`}
            text={"Change Password"}
            className={"py-1"}
          />
      </div>
      <div className="mt-5 flex flex-col gap-3">
        <p className="flex flex-col gap-2">
          <span className="font-semibold"> Email:</span>{" "}
          <span className="lowercase">{user?.email}</span>
        </p>
        <div>

          <Button
            to={`/account/profile/email/change`}
            text={"Change Email"}
            className={"py-1"}
          />
        </div>
      </div>
</div>
    </div>
    </div>
  );
}

export default SecurityProfile;
