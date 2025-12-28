import CircularLoading from "../../../../../components/CircularLoading";

export default function TestSubmissions({ submissions }) {
  console.log(submissions)
  return submissions != null ? (
    submissions.length ? (
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-10 pb-2">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50  ">
            <tr>
              <th scope="col" className="p-1 md:px-2 py-2">
                Name
              </th>

              <th scope="col" className="p-1 md:px-2 py-2">
                score
              </th>
            </tr>
          </thead>
          <tbody className="">
            {submissions.map((sb) => (
              <>
              <th
                scope="row"
                className="flex items-center p-1 md:px-2 py-2 text-gray-900 whitespace-nowrap "
              >
                <div className="flex items-center">
                  <div className="shrink-0 hidden md:block">
                    {sb.user?.avatar ? (
                      <img
                        className="w-8 h-8 rounded-full"
                        src={ENDPOINT + sb.user.avatar}
                        alt="Neil image"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-green-200 items-center justify-center flex">
                        {sb.user.first_name[0]}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 ml-1">
                    <p className="text-xs md:text-sm font-medium text-gray-900 truncate ">
                      {sb.user.first_name} {sb.user.last_name}
                    </p>
                  </div>
                </div>
              </th>
            <td className="p-1 md:px-2 py-2">{sb.score}</td>
              </>
            ))}

          </tbody>
        </table>
      </div>
    ) : (
      <p className="p-2">No submissions for now</p>
    )
  ) : (
    <CircularLoading />
  );
}
