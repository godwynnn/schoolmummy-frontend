import React from "react";
import filterData from "../utils/filterList";
import { Search } from "@mui/icons-material";

function SearchInput({ data, setter }) {
  return (
    <div class="relative flex items-center justify-center justify-items-center">
      <Search class="absolute w-5 h-5 top-2.5 left-2.5 text-slate-600" />
      <input
        onChange={(e) => {
          filterData(e.target.value, data, setter, [
            "name",
            "gender",
            "mode",
          ]);
        }}
        class="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-10 pr-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
        placeholder="Enter School name to search"
      />
    </div>
  );
}

export default SearchInput;
