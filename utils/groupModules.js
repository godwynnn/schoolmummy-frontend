// groupModules.js
export default function groupModules(modules = []) {
  return modules.reduce((acc, m) => {
    const key = m.content_type || "other";
    if (!acc[key]) acc[key] = [];
    acc[key].push(m);
    return acc;
  }, {});
}
