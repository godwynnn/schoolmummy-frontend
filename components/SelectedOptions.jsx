import { XMarkIcon } from "@heroicons/react/24/outline";

function SelectedOptions({ options, setSelectedOptions, setOriginalOptions }) {
  return (
    options.length > 0 && (
      <div className="flex-row flex gap-1 mt-4 w-full flex-wrap justify-center">
        {options.map((option, index) => (
          <div
            key={option.value}
            className="border border-blue-600 px-2 py-1 rounded-md justify-between flex-row gap-1 items-center flex"
          >
            <p className="font-lexend-regular text-sm text-blue-800 capitalize">
              {option.title}
            </p>
            <div className=" cursor-pointer">
              <XMarkIcon
                width={15}
                color={"black"}
                className=""
                onClick={() => {
                  setOriginalOptions((current) => [...current, option]);
                  setSelectedOptions((current) => [
                    ...current.filter(
                      (selectedOption, _) =>
                        selectedOption.value != option.value,
                    ),
                  ]);
                }}
              ></XMarkIcon>
            </div>
          </div>
        ))}
      </div>
    )
  );
}

export default SelectedOptions;
