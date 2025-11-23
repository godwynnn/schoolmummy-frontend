
function CustomBadge({ text, status }) {
  return (
    <span className={`text-[10px] ${ status == 'danger'?'text-red-600 bg-red-50':'text-green-800 bg-green-50'} rounded-lg px-2 py-1 font-medium`}>
      {text}
    </span>
  );
}

export default CustomBadge;
