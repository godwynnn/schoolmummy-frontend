
function Input({label,value,placeholder, onChange, id, name, type, required, autoComplete, className}) {
    return (
        <>
            <label
                htmlFor={id}
                className="block text-sm/6 font-medium text-gray-900"
            >
                {label}
            </label>
            <div className="mt-2">
                <input value={value}
                placeholder={placeholder}
                onChange={(e)=>onChange(type!= 'file'?e.target.value:e.target.files[0])}
                    id={id}
                    name={name}
                    type={type}
                    required={required}
                    autoComplete={autoComplete}
                    className={`${className} block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 
                    border-1 -border-offset-1 border-solid
                    border-gray-300 placeholder:text-gray-400 focus:border-2 
                    focus:-border-offset-2 focus:border-indigo-400 sm:text-sm/6`}
                />
            </div>
        </>
    )
}

export default Input