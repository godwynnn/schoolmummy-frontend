import React from "react";
import { Link } from "react-router-dom";

function Games() {
  document.title = 'Games - SchoolMummy'
  return (
    <section>
      <div
        className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
            border-neutral-100 border text-center bg-white "
      >
        <Link className="p-5 block" to={`/games/basic`}>
          <p className="font-display mb-2 font-semibold">
            Basic
          </p>
        </Link>
      </div>
    </section>
  );
}

export default Games;
