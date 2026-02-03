import { Search, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import AddChild from "./components/AddChild";
import ChildrenCard from "./components/ChildrenCard";

function ChildrenList() {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setModalStatus } = useModalContext();

  useEffect(() => {
    setLoading(true);
    submitRequest({
      url: "/parentconsole/children",
      method: "GET",
      onSuccess: (res) => {
        setChildren(res?.data);
        setLoading(false);
      },
    });
  }, []);

  return (
    <>
      {!loading ? (
        <div className="p-10 max-w-7xl mx-auto w-full flex h-full flex-col gap-10">
          <div className="flex  flex-col lg:flex-row  justify-between ">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-extrabold text-teal-500 tracking-tight">
                Your Kids
              </h2>
              <p className="text-slate-500 text-sm">
                Monitor progress and manage educational goals for your Kids.
              </p>
            </div>

            <div className="grid grid-cols-2 space-x-5">
              <Link
                to={`/parentconsole/schools/find`}
                className="  py-2.5 flex items-center justify-center gap-2 rounded-lg  px-6 border-2 border-teal-500 bg-white text-teal-500 text-sm font-bold hover:bg-teal-500 hover:text-white transition-all"
              >
                <span className="material-symbols-outlined text-sm">
                  <Search />
                </span>
                Find School
              </Link>

              <button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <AddChild
                        setChildren={setChildren}
                        setModalStatus={setModalStatus}
                      />
                    ),
                    title: `Add Child`,
                  }))
                }
                className="bg-teal-700 cursor-pointer text-white  justify-center py-2.5 rounded-lg font-semibold text-sm flex items-center hover:bg-primary-hover transition-colors shadow-sm shadow-teal-100"
              >
                <span className="material-symbols-outlined text-sm ">
                  <UserPlus />
                </span>
                Add Kid
              </button>
            </div>
          </div>

          {!children?.length ? (
            <p className="text-gray-400 text-center text-3xl">No Data Found</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ChildrenCard children={children} />
            </div>
          )}
        </div>
      ) : (
        <CircularLoading />
      )}
    </>
  );
}

export default ChildrenList;
