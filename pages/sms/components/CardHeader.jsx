export default function CardHeader({ logoBase64, school, campus }) {
  console.log(logoBase64);
  return (
    <div className="w-full p-2 flex flex-col items-end text-right z-10 relative">
      {logoBase64 ? (
        <img
          src={logoBase64}
          alt="School Logo"
          className="w-8 h-8 mb-1 object-contain"
        />
      ) : (
        <div className="w-8 h-8 rounded-full bg-gray-200 mb-1" />
      )}
      <p className="text-[10px] font-bold text-black  uppercase leading-3">
        {school?.name}
      </p>
      <div className="h-4">
        {campus && (
          <p className="text-[10px] font-normal text-gray-800 uppercase leading-3">
            {campus?.name}
          </p>
        )}
      </div>
    </div>
  );
}
