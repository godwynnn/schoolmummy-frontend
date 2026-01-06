import { ENDPOINT } from "../../../utils/env";

export default function CardPhoto({ avatarBase64, primaryColor, user }) {
  return (
    <div className="w-28 h-28 flex justify-center items-center border-8 border-white rounded-full bg-white">
      <img src={`${avatarBase64 || ENDPOINT + user.avatar}`}
        className="w-24 h-24 rounded-full border-4"
        style={{
          borderColor: primaryColor,
        }}
      />
    </div>
  );
}
