import React from "react";
import { Link } from "react-router-dom";

function Basic() {
  return (
    <div className="text-center mt-4 flex flex-wrap gap-5">
      <div
        className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
                    border-neutral-100 border bg-white "
      >
        <Link className="p-5 block" to={`/games/basic/addition`}>
          <p className="font-display mb-2 font-semibold">Addition</p>
        </Link>
      </div>
      <div
        className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
                    border-neutral-100 border bg-white "
      >
        <Link className="p-5 block" to={`/games/basic/subtraction`}>
          <p className="font-display mb-2 font-semibold">Subtraction</p>
        </Link>
      </div>
      <div
        className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
                    border-neutral-100 border bg-white "
      >
        <Link className="p-5 block" to={`/games/basic/multiplication`}>
          <p className="font-display mb-2 font-semibold">Multiplication</p>
        </Link>
      </div>
      <div
        className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
                    border-neutral-100 border bg-white "
      >
        <Link className="p-5 block" to={`/games/basic/division`}>
          <p className="font-display mb-2 font-semibold">Division</p>
        </Link>
      </div>
      <div
        className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
                    border-neutral-100 border bg-white "
      >
        <Link className="p-5 block" to={`/games/basic/match-the-sum`}>
          <p className="font-display mb-2 font-semibold">Match The Sum</p>
        </Link>
      </div>
     
    </div>
  );
}

export default Basic;
