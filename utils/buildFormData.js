// utils/buildFormData.js
export const buildFormData = (dataObj) => {
  const formData = new FormData();

  Object.entries(dataObj).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      formData.append(key, value);
    }
  });

  return formData;
};
