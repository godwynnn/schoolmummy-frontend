export default function PageHeading({ title, rightContent }) {
  return (
    <div className="flex flex-wrap gap-4 justify-between  items-center border-b-gray-200 p-2 px-4 border-b">
      <p className="text-lg font-semibold">{title}</p>
      {rightContent && <div>{rightContent}</div>}
    </div>
  );
}
