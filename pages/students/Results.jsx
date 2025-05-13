import React, { useEffect, useState } from "react";
import ResultItem from "../../components/student/ResultItem";
import { useResultsContext } from "../../contexts/student/ResultsContext";
import SearchInput from "../../components/SearchInput";

function Results() {
  const { results } = useResultsContext();
  const [filterResults, setFilteredResults] = useState(results)

  useEffect(()=>{
    setFilteredResults(()=>results)
  },[results])
  return (
    <>
      {" "}
      <div className="flex flex-col items-center">
        <div className="container border-b border-b-gray-200 pb-3 flex flex-wrap items-center justify-between">
          <p className="text-lg">My Results</p>
        </div>
      </div>
      <div className="mt-10 w-md">
        <SearchInput  placeholder={'Search Results'} data={results} attributes={['id','str']} setter={setFilteredResults} />
        <div className="mt-10">

        {filterResults?.length
          ? filterResults.map((result, _) => (
              <ResultItem key={result.id} result={result} />
            ))
          : ""}
        </div>
      </div>
    </>
  );
}

export default Results;
