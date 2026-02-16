import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import CircularLoading from "../../components/CircularLoading";
import { submitRequest } from "../../utils/submitRequest";
import ClosestSchoolsModal from "../general/components/ClosestSchoolsModal";
import GeneralNavbar from "../landing/components/GeneralNavbar";
import SchoolsCard from "./components/SchoolsCard";

function SchoolsList() {
  const [schools, setSchools] = useState([]);
  const [filteredQuery, setFilteredQuery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterLoading, setFilterLoading] = useState(true);
  const { ref, inView } = useInView();
  const Entries = 6;
  const [offset, setOffset] = useState(Entries);
  const [Query, setQuery] = useState();
  document.title = "Find Schools - SchoolMummy";
  useEffect(() => {
    setLoading(true);
    submitRequest({
      url: "/academy/all-schools",
      method: "GET",
      params: { limit: 6, offset: 0 },
      onSuccess: (res) => {
        setSchools(res?.profiles);
        setLoading(false);
      },
    });
  }, []);

  const FetchQuery = async (value) => {
    if (value <= 0) {
      setFilteredQuery([]);
      setFilterLoading(false);
      return [];
    }

    const res = await submitRequest({
      url: "/academy/all-schools",
      method: "GET",
      params: { limit: 6, offset: 0, q: value },
    });

    return res;
  };

  const handleSubmit = async () => {
    setQuery(Query);
    // setSchools(filteredQuery)
    const data = await FetchQuery(Query);
    if (data?.status === "success") {
      setSchools(data?.profiles);
      setFilteredQuery([]);
      setFilterLoading(false);
    }
  };

  const handleChange = async (e) => {
    e.preventDefault();
    setFilterLoading(true);
    setQuery(e.target.value);
    const data = await FetchQuery(e.target.value);
    if (data?.status === "success") {
      setFilteredQuery(data?.profiles);
      setFilterLoading(false);
    }
  };

  const loadMoreEntries = () => {
    const result = [];
    const res = submitRequest({
      url: "/academy/all-schools",
      method: "GET",
      params: { limit: Entries, offset: offset },
      onSuccess: (res) => {
        setSchools((prev) => [...prev, ...res?.profiles]);
        setOffset((offset) => offset + Entries);
      },
    });
    // res.data.forEach((val, idx) => {
    //   console.log(val)
    //   if (val.questions.length > 0) {
    //     result.push(val)
    //   }
    // })
  };

  useEffect(() => {
    if (inView) {
      loadMoreEntries();
    }
  }, [inView]);

  return (
    <>
      <GeneralNavbar
        centerContent={
          <div
            className="relative :bg-gray-900 p-0 bg-gray-100 rounded-full border border-gray-200 group
            :border-gray-800 max-w-4xl mx-auto"
          >
            <div className="flex flex-row gap-2 items-center">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Search size={20} />
                </div>
                <input
                  value={Query}
                  onChange={handleChange}
                  className="w-full outline-none text-sm pl-12 pr-4 bg-transparent border-none focus:ring-0 placeholder:text-gray-400 :text-white"
                  placeholder="Search by school name"
                  type="text"
                />
              </div>
              <div className="grid grid-cols-1  max-sm:grid-cols-2 items-center gap-2  p-1">
                <button
                  disabled={!Query}
                  onClick={handleSubmit}
                  className="bg-primary max-sm:col-span-2 hover:bg-sky-100 cursor-pointer text-gray-700 p-2 px-2 text-sm rounded-full hover:brightness-110 transition-all 
                   "
                >
                  Search
                </button>
              </div>
            </div>

            {/* Dropdown */}
            {filteredQuery?.length > 0 && (
              <ul className="absolute left-0 z-10 mt-2 w-full bg-white :bg-gray-900 border border-gray-200 :border-gray-700 rounded-sm shadow-lg">
                <>
                  {filteredQuery.map((item, index) => (
                    <li
                      key={index}
                      className="px-4 py-3 cursor-pointer hover:bg-gray-100 :hover:bg-gray-800"
                      onClick={() => {
                        setQuery(item?.name);
                        setSchools([item]);
                        setFilteredQuery([]);
                      }}
                    >
                      {item?.name}
                    </li>
                  ))}
                </>
              </ul>
            )}
          </div>
        }
      />
      {!loading ? (
        <main className="max-w-7xl mx-auto px-6 py-10">
          {/* <!-- Stats and Quick Filters --> */}
          <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
            <h2 className="font-bold text-gray-700 :text-white">
              Showing {schools.length} School(s)
            </h2>
            <div className="grid  grid-cols-4 max-sm:grid-cols-2 gap-1 overflow-x-auto pb-2 scrollbar-hide">
              {/* <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold border border-primary/20">All Schools</button> */}
              {/* <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-white :bg-gray-800 border border-border-light :border-gray-700 text-sm font-medium text-sky-600 :text-sky-300 hover:border-primary transition-colors">Popular Near You</button> */}
              {/* <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-white :bg-gray-800 border border-border-light :border-gray-700 text-sm font-medium text-sky-600 :text-sky-300 hover:border-primary transition-colors">Recently Added</button> */}
              {/* <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-white :bg-gray-800 border border-border-light :border-gray-700 text-sm font-medium text-sky-600 :text-sky-300 hover:border-primary transition-colors">Top Rated</button> */}
            </div>
          </div>

          {/* <!-- School Grid --> */}

          {schools?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* <!-- School Card 1 --> */}
              <SchoolsCard schools={schools} />
            </div>
          ) : (
            ""
          )}

          <ClosestSchoolsModal />
          <div className="mt-16 text-center">
            {/* <button className="px-10 py-4 bg-white :bg-white border-2 border-sky-500 hover:border-sky-700 text-sky-500 font-bold rounded-xl transition-all shadow-lg shadow-gray-200/50 :shadow-none inline-flex items-center gap-3">
                            Load More Schools
                            <span className="material-symbols-outlined"><ChevronDown /></span>
                        </button> */}
            <div ref={ref}></div>
          </div>
        </main>
      ) : (
        <CircularLoading />
      )}
    </>
  );
}

export default SchoolsList;
