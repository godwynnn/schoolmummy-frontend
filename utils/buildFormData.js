export const buildFormData = (dataObj) => {
  const formData = new FormData();

  const appendFormData = (formData, key, value) => {
    if (value === null || value === undefined) return;

    // If value is an array (e.g., multiple images)
    if (Array.isArray(value)) {
      value.forEach((item) => {
        // Append files with key as "media[]" for Django
        if (item instanceof File) {
          formData.append(`${key}[]`, item);
        } else {
          appendFormData(formData, `${key}[]`, item);
        }
      });
      return;
    }

    // If value is an object (nested data)
    if (typeof value === "object" && !(value instanceof File)) {
      Object.entries(value).forEach(([subKey, subValue]) => {
        appendFormData(formData, `${key}[${subKey}]`, subValue);
      });
      return;
    }

    // Normal append (string, number, boolean, File, etc.)
    formData.append(key, value);
  };

  Object.entries(dataObj).forEach(([key, value]) => {
    appendFormData(formData, key, value);
  });

  // Optional: log all entries for debugging
  for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }

  return formData;
};
