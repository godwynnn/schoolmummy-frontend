import { Search, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../../components/Button";
import AddChild from "./AddChild";
import ChildrenCard from "./ChildrenCard";

function ChildrenTab({ children, setModalStatus, setChildren }) {
  return (
    <>
      <section className="flex flex-col gap-6">
        {/* <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-teal-500">Your Children</h3>
              <Link to={'/parentconsole/children'} className="text-primary text-xs hover:text-teal-400 text-teal-500 font-bold flex items-center gap-1 hover:underline">
                VIEW ALL PROFILES <span className="material-symbols-outlined text-sm"><ArrowRight /></span>
              </Link>
            </div> */}

        <div className="flex  flex-col lg:flex-row  justify-between ">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-teal-500 tracking-tight">
              Your Kids
            </h2>
            <p className="text-slate-500 text-sm">
              Monitor progress and manage educational goals for your Kids.
            </p>
          </div>

          <div className="grid md:grid-cols-2 max-sm:grid-cols-1 gap-5">
            <Link
              to={`/schools`}
              className=" w-full py-0 h-9 flex items-center justify-center gap-2 rounded-lg col-span-1  px-6 border-2 border-teal-500 bg-white text-teal-500 text-sm font-bold hover:bg-teal-500 hover:text-white transition-all"
            >
              <span className="material-symbols-outlined text-sm">
                <Search />
              </span>
              Find School
            </Link>

            <Button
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
              Icon={UserPlus}
              text={"Add Kid"}
              className="col-span-1 w-full "
              //  className="bg-teal-700 cursor-pointer text-white h-16  justify-center py-2.5 rounded-lg font-semibold text-sm flex items-center hover:bg-primary-hover transition-colors shadow-sm shadow-teal-100"
            />
          </div>
        </div>

        {!children?.length ? (
          <p className="text-gray-400 text-center text-3xl">No Data Found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ChildrenCard children={children.slice(0, 6)} />
          </div>
        )}
      </section>
    </>
  );
}

export default ChildrenTab;
