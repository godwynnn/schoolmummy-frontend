import React from 'react'
import ResultItem from '../../components/student/ResultItem'

function Result() {
    return (
        <>
            <div className="container border-bottom mt-2 p-3">
                    <p className="text-lg">My Results
                    </p>
            </div>

            <div className="container p-0">
                <div className="container p-3">
                    <div className="row">
                        <div className="col-xl-12">
                            <p className="">

                                <div className="uk-position-relative topbar-search ">
                                    <button id="results" uk-tooltip="Click to change result" className=" btn-primary btn rounded-4"><i
                                        className="fa fa-calendar uk-margin-right"></i> Select result </button>
                                    <div uk-dropdown="mode: click;position:bottom-center " id="results-list"
                                        className="rounded-4 p-0 uk-overflow-hidden">
                                        <div className="p-2">
                                            <div className="uk-position-relative topbar-search">
                                                <label className="uk-position-center-right mx-2"><i className="fa fa-search"></i></label>
                                                <input type="text" placeholder="Enter result name to search" required target="result"
                                                    target-params="name" id="search-result"
                                                    className="form-control uk-width-1-1 border-0 bg-info-light px-4 rounded-3 search-list" />
                                            </div>
                                        </div>

                                        <ResultItem />
                                    </div>


                                </div>
                            </p>
                        </div>
                    </div>
                </div>

                <ResultItem />

                {/* {% include 'student/result_template.html' %} */}

            </div>
        </>
    )
}

export default Result
