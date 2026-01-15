import QRCode from "react-qr-code";

export default function CardQRCode({ user, school, campus }) {
  console.log(user)
  return (
    <div className="bg-white p-[2px]">
      <QRCode
        value={`${user?.public_id}-${school?.id}-${campus?.id}`}
        size={80}
        fgColor="#000000"
        bgColor="#ffffff"
      />
      <p className="text-xs leading-4 font-bold text-black text-right">{user.public_id}</p>

    </div>
  );
}
