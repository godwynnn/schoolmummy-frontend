import React from "react";
import { Link } from "react-router-dom";

function DragAndDrop() {
  return (
    <div className="text-center mt-4">
      <div
        className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
                    border-neutral-100 border bg-white "
      >
        <Link className="p-5 block" to={`/games/basic/match-the-sum`}>
          <p className="font-display mb-2 font-semibold">Match The Sum</p>
        </Link>
      </div>

      <div
        className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
                    border-neutral-100 border bg-white "
      >
        <Link className="p-5 block" to={`/games/basic/sort-the-numbers`}>
          <p className="font-display mb-2 font-semibold">Sort the Numbers</p>
        </Link>
      </div>
    </div>
  );
}

export default DragAndDrop;
