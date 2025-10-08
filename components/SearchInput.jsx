import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import filterData from "../utils/filterList";

function SearchInput({ data, setter, attributes, onInput, placeholder }) {
  return (
    <div className="relative flex items-center justify-center justify-items-center md:w-md">
      <MagnifyingGlassIcon
        width={17}
        className="absolute top-3.5 left-2.5 text-slate-600"
      />
      <input
        onInput={oninput && oninput()}
        onChange={(e) => {
          filterData(e.target.value, data, setter, attributes);
        }}
        className="w-full bg-transparent focus:bg-teal-50 placeholder:text-black text-sm border border-slate-200 rounded-3xl pl-8 pr-3 py-3 pb-2 transition
         duration-300 ease focus:outline-none focus:border-3 focus:border-teal-500"
        placeholder={placeholder}
      />
    </div>
  );
}

export default SearchInput;
