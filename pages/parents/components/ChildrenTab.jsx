import { UserPlus } from "lucide-react";
import Button from "../../../components/Button";
import AddChild from "./AddChild";
import ChildrenCard from "./ChildrenCard";

function ChildrenTab({ children, setModalStatus, setChildren }) {
  return (
    <>
      <section className="flex flex-col gap-6">
        <div className="flex  flex-wrap gap-4  justify-between ">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-medium text-gray-700">Your Children</h2>
            <p className="text-slate-500 text-sm">
              Monitor progress and manage educational goals for your Children.
            </p>
          </div>

          <div className="">
            <Button
              variant="ghost"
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
              text={"Add Child"}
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
