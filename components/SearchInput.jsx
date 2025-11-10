import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import filterList from "../utils/filterList";

/**
 * Universal search input with debounce and clear button.
 *
 * Props:
 * - data: array — dataset to search
 * - setter / setFiltered / setResult: function — setState function to update filtered list
 * - attributes: array — keys to match if data is array of objects
 * - matcher: function (optional) — custom match logic
 * - placeholder: string — input placeholder
 * - delay: number (optional) — debounce delay in ms (default: 300)
 */
function SearchInput({
  data = [],
  setter, // preferred name
  setFiltered, // backward compat with Teachers.jsx usage
  setResult, // backward compat with older code
  attributes = [],
  matcher,
  placeholder = "Search...",
  delay = 300,
}) {
  // pick whatever setter was passed
  const setData = setFiltered || setter || setResult;
  if (typeof setData !== "function") {
    // fail early in dev - helpful error message
    // eslint-disable-next-line no-console
    console.error(
      "SearchInput: no setter function provided. Pass `setter` or `setFiltered` (function)."
    );
  }

  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      const filtered = matcher
        ? data.filter((d) => matcher(d, String(query).toLowerCase()))
        : filterList({
            value: query,
            data,
            attributes,
          });

      // only call if we actually have a setter function
      if (typeof setData === "function") setData(filtered);
    }, delay);

    return () => clearTimeout(handler);
  }, [query, data, attributes, matcher, setData, delay]);

  return (
    <div className="relative flex items-center md:w-md w-full">
      <MagnifyingGlassIcon
        width={17}
        className="absolute top-3.5 left-2.5 text-slate-600"
      />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-transparent focus:bg-teal-50 placeholder:text-black text-sm border border-gray-300 rounded-md pl-8 pr-8 py-3 pb-2 transition duration-300 ease focus:outline-none focus:border-2 focus:border-teal-500"
        placeholder={placeholder}
      />
      {query && (
        <XMarkIcon
          width={17}
          onClick={() => setQuery("")}
          className="absolute right-2.5 top-3.5 text-slate-500 cursor-pointer hover:text-slate-700 transition"
        />
      )}
    </div>
  );
}

export default SearchInput;
