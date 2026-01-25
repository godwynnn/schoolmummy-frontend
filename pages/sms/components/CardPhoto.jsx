import { ENDPOINT } from "../../../utils/env";

export default function CardPhoto({ avatarBase64, secondaryColor, user }) {
  return (
    <div className="w-26 h-26 flex justify-center items-center border-6 border-white rounded-full bg-white">
      <img src={`${avatarBase64 || ENDPOINT + user.avatar}`}
        className="w-23 h-23 rounded-full border-4"
        style={{
          borderColor: secondaryColor,
        }}
      />
    </div>
  );
}
