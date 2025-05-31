import { Link } from "react-router-dom";
import GameMenu from "./GameMenu";

function GameSideNav({ menuItems }) {
  return (
    <>
      <div className="w-full">
        <div className="h-screen md:w-40 justify-items-center flex flex-col">
          <div className="text-center mt-3 p-2 px-5">
            <Link
              to={
                menuItems.filter((item, _) => item.title == "Dashboard")[0]
                  ?.to || "/"
              }
              className="text-center bg-orange-200 rounded-full p-2 flex justify-items-center items-center flex-col"
            >
              <img src="/images/logo-full-h.png" className="" alt="" />
            </Link>
          </div>

          <div className="mt-5 flex flex-col items-center rounded-full p-3 bg-black w-14 ml-5">
            <GameMenu menuItems={menuItems} />
          </div>
        </div>
      </div>
    </>
  );
}

export default GameSideNav;
