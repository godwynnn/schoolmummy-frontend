/**
 * A reusable data filtering utility.
 * Returns filtered results instead of mutating state.
 *
 * @param {Object} options
 * @param {string} options.value - Search input value
 * @param {Array} options.data - Array of arrays or objects to filter
 * @param {Function} [options.matcher] - Optional custom matcher function
 * @returns {Array} Filtered results
 */
export default function filterData({ value, data, matcher }) {
  if (!value || value.trim() === "") return data;

  const lowerValue = String(value).toLowerCase();

  return data.filter((entry) => {
    if (Array.isArray(entry)) {
      // Handle array of arrays
      return entry.some((el) =>
        String(el).toLowerCase().includes(lowerValue)
      );
    }

    if (typeof entry === "object" && entry !== null) {
      // Handle array of objects — allow matcher override
      if (matcher) return matcher(entry, lowerValue);
      return Object.values(entry).some((val) =>
        String(val).toLowerCase().includes(lowerValue)
      );
    }

    // Handle array of strings or numbers
    return String(entry).toLowerCase().includes(lowerValue);
  });
}
