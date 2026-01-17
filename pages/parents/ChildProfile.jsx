import React from 'react'
import ChildReport from './components/ChildReport';
import Profile from './components/Profile';
import { useState, useEffect, useRef } from "react";
import { submitRequest } from '../../utils/submitRequest';
import { useParams } from 'react-router-dom';
import CircularLoading from '../../components/CircularLoading';

const TABS = [
    { key: "report", label: "Report" },
    { key: "child_profile", label: "Child Profile" },

];




function ChildProfile() {

    const [activeTab, setActiveTab] = useState("report");
    const [child, setChild] = useState([])
    const [loading, setLoading] = useState(true)
    const { pcid } = useParams()

    useEffect(() => {
        setLoading(true)
        submitRequest({

            url: `/parent/child/${pcid}`,
            method: 'GET',
            onSuccess: (res) => {
                setChild(res?.data)
                setLoading(false)
            }
        })
    }, [])


    return (
        <>

            {!loading ?
                <main className="flex-1 flex flex-col overflow-hidden bg-background-light px-[10%] relative w-full">
                    <div className="flex  border-b border-slate-200 gap-8 mb-8 overflow-x-auto no-scrollbar">


                        {TABS.map(tab => {
                            const isActive = activeTab === tab.key;

                            return (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`flex flex-col items-center pb-4 font-bold text-sm 
                                    w-full transition-colors
          ${isActive
                                            ? "border-b-2 border-teal-700 text-teal-500"
                                            : "border-b-2 border-transparent text-slate-500 hover:text-teal-700"
                                        }
        `}
                                >
                                    {tab.label}
                                    {/* {tab.key === "report" && (
                                    <span className="ml-1 text-[10px] bg-primary/10 px-2 py-0.5 rounded-full">
                                        {notifications.length}
                                    </span>
                                )} */}
                                </button>
                            );
                        })}





                    </div>


                    <div className="space-y-6 flex flex-col  w-full ">
                        {activeTab === 'report' ?
                            <ChildReport report={child} />
                            :
                            <Profile data={child} />

                        }

                    </div>
                </main>
                :
                <CircularLoading />

            }



        </>
    )
}

export default ChildProfile