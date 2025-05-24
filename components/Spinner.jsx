import React from "react";
import BarLoader from "react-spinners/BarLoader";

function Spinner({ loading,width }) {
  const overide = {
    display: "block",
  };
  return (
    <>
      <div className={`fixed z-30 md:ml-40 justify-center top-0 items-center flex self-center`
       
      } style={{width:width}}>
        <BarLoader
          className="self-center w-full"
          width={"100%"}
          color="#000000"
          loading={loading}
          cssOverride={overide}
        />
      </div>
    </>
  );
}

export default Spinner;
