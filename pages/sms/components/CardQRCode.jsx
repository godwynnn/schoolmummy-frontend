import QRCode from "react-qr-code";

export default function CardQRCode({ user, school, campus }) {
  console.log(user)
  return (
    <div className="bg-white p-[2px]">
      <QRCode
        value={`${user?.public_id}-${school?.id}-${campus?.id}`}
        size={65}
        fgColor="#000000"
        bgColor="#ffffff"
      />
    </div>
  );
}
