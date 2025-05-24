import React from "react";
import filterData from "../utils/filterList";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

function SearchInput({ data, setter, attributes, onInput,placeholder }) {
  return (
    <div className="relative flex items-center justify-center justify-items-center">
      <MagnifyingGlassIcon width={17} className="absolute top-3.5 left-2.5 text-slate-600" />
      <input
        onInput={ oninput && oninput()}
        onChange={(e) => {
          filterData(e.target.value, data, setter, attributes);
        }}
        className="w-full bg-transparent placeholder:text-black text-sm border border-slate-200 rounded-3xl pl-8 pr-3 py-3 pb-2 transition duration-300 ease focus:outline-none focus:border-3 focus:border-blue-500"
        placeholder={placeholder}
      />
    </div>
  );
}

export default SearchInput;
