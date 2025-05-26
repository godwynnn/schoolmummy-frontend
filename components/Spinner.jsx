import React from "react";
import BarLoader from "react-spinners/BarLoader";

function Spinner({ loading,width,className }) {
  const overide = {
    display: "block",
  };
  return (
    <>
      <div className={`fixed z-30 justify-center top-0 items-center flex self-center ${className}`
       
      } style={{width:width || '100%'}}>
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
