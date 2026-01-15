import React from 'react'
import ChildReport from './components/ChildReport';
import Profile from './components/Profile';
import { useState, useEffect, useRef } from "react";
import { submitRequest } from '../../utils/submitRequest';
import { useParams } from 'react-router-dom';

const TABS = [
    { key: "report", label: "Report" },
    { key: "child_profile", label: "Child Profile" },

];

const notifications = [
    {
        id: 1,
        type: "approvals",
        title: "Field Trip Approved for Sarah",
        time: "2h ago",
    },
    {
        id: 2,
        type: "alerts",
        title: "New Math Performance Report: Leo",
        time: "5h ago",
    },
    {
        id: 3,
        type: "tutors",
        title: "Message from Mr. Harris (English Tutor)",
        time: "8h ago",
    },
    {
        id: 4,
        type: "approvals",
        title: "Subscription Renewed",
        time: "1d ago",
    },
];


function ChildProfile() {

    const [activeTab, setActiveTab] = useState("report");
    const [child, setChild] = useState([])
    const {pcid}=useParams()

    useEffect(() => {
        submitRequest({
            url: `/parent/child/${pcid}`,
            method: 'GET',
            onSuccess: (res) => {
                setChild(res?.data)
            }
        })
    }, [])

    const filteredNotifications =
        activeTab === "child_profile"
            ? notifications
            : notifications.filter(n => n.type === activeTab);

    return (
        <>

            <main className="flex-1 flex flex-col overflow-hidden bg-background-light px-[10%] relative w-full">
                <div className="flex  border-b border-slate-200 gap-8 mb-8 overflow-x-auto no-scrollbar">


                    {TABS.map(tab => {
                        const isActive = activeTab === tab.key;

                        return (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={`flex flex-col items-center pb-4 font-bold text-sm min-w-fit transition-colors
          ${isActive
                                        ? "border-b-2 border-primary text-primary"
                                        : "border-b-2 border-transparent text-slate-500 hover:text-slate-900"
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
        </>
    )
}

export default ChildProfile