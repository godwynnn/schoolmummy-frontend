import Input from "../../../components/Input";

export default function DateRangePicker({ value, onChange }) {
  const handleChange = (v) => {
    const { name, value: newValue } = v;
    onChange({ ...value, [name]: newValue });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input
        type="date"
        name="start"
        label="Start Date"
        value={value.start || ""}
        onChange={(v)=>handleChange({name:'start',value:v})}
        className="w-full"
      />
      {/* <span className="text-gray-500">–</span> */}
      <Input
        type="date"
        name="end"
        label="End Date"
        value={value.end || ""}
        onChange={(v)=>handleChange({name:'end',value:v})}
        className="w-full"
      />
    </div>
  );
}
