import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useMemo, useState } from "react";
import filterList from "../utils/filterList";

function SearchInput({
  data = [],
  setter,
  setFiltered,
  setResult,
  attributes = [],
  matcher,
  placeholder = "Search...",
  delay = 300,
}) {
  /** ----------------------------------------------------
   * 1. Fully stabilize the setter
   * ---------------------------------------------------- */
  const setData = useMemo(
    () => setFiltered || setter || setResult,
    [setFiltered, setter, setResult]
  );

  if (typeof setData !== "function") {
    console.error(
      "SearchInput error: No setter provided. Expected setter, setFiltered, or setResult."
    );
  }

  /** ----------------------------------------------------
   * 2. Stabilize all external inputs
   *    These wrappers prevent infinite useEffect calls
   * ---------------------------------------------------- */

  // `data` -> stable identity based on its contents
  const stableData = useMemo(() => data, [JSON.stringify(data)]);

  // `attributes` -> stable identity
  const stableAttributes = useMemo(
    () => attributes,
    [attributes.join("|")]
  );

  // `matcher` -> stable function wrapper
  const stableMatcher = useCallback(
    matcher ? (item, q) => matcher(item, q) : null,
    [matcher]
  );

  /** ----------------------------------------------------
   * 3. Query state
   * ---------------------------------------------------- */
  const [query, setQuery] = useState("");

  /** ----------------------------------------------------
   * 4. Debounced computation
   *    Runs ONLY when query changes
   * ---------------------------------------------------- */
  useEffect(() => {
    const handler = setTimeout(() => {
      const cleanedQuery = String(query).trim().toLowerCase();

      const filtered = stableMatcher
        ? stableData.filter((d) => stableMatcher(d, cleanedQuery))
        : filterList({
            value: cleanedQuery,
            data: stableData,
            attributes: stableAttributes,
          });

      if (typeof setData === "function") {
        setData(filtered);
      }
    }, delay);

    return () => clearTimeout(handler);
  }, [query, stableData, stableAttributes, stableMatcher, delay, setData]);

  /** ----------------------------------------------------
   * 5. UI
   * ---------------------------------------------------- */
  return (
    <div className="relative flex items-center md:w-md w-full">
      <MagnifyingGlassIcon
        width={17}
        className="absolute top-3.5 left-2.5 text-slate-600"
      />

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-transparent focus:bg-teal-50 placeholder:text-black text-sm border border-gray-300 rounded-full pl-8 pr-8 py-3 pb-2 transition duration-300 ease focus:outline-none focus:border-2 focus:border-teal-500"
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
