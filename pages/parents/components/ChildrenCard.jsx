import React from 'react'
import ChildReport from './ChildReport'
import { useModalContext } from '../../../contexts/ModalContext'
import { Link } from 'react-router-dom'

function ChildrenCard({ children }) {
    const { setModalStatus } = useModalContext()
    // console.log(children)
    return (
        <>
            {children.map((val) => {
                return (<div key={val?.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-primary transition-all group">
                    <div className="p-6 flex flex-col items-center text-center">
                        <div className="relative mb-4">
                            <div className="size-20 rounded-full bg-cover bg-center border-4 border-white shadow-md group-hover:scale-105 transition-transform"></div>
                            <span className="absolute bottom-0 right-0 size-4 bg-green-500 border-2 border-white rounded-full"></span>
                        </div>
                        <h4 className="text-base font-bold text-teal-500">{val?.child?.first_name} {val?.child?.last_name}</h4>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">{`${val?.admission_status?.student_school?.school?.name || 'no school yet'}`} • Grade: {val?.admission_status?.student_school?.class_profile?.school_class?.name || 'Not Assigned'}</p>
                        <div className="flex w-full gap-2 mt-6">
                            
                            <Link to={`/parentconsole/pc/${val?.id}`} className="flex-1 px-3 py-2 text-[11px] font-bold bg-teal-500  text-white border border-slate-200 rounded-lg hover:bg-slate-50  hover:text-teal-500 transition-colors uppercase">Profile</Link>
                            
                            
                            
                            {/* <button
                                onClick={() => setModalStatus(() => ({
                                    isOpen: true,
                                    content: <ChildReport report={val} />,
                                    title: `${val?.child?.first_name} ${val?.child?.last_name} Report`,
                                }))}
                                className="flex-1 px-3 py-2 text-[11px] font-bold bg-teal-500 text-white rounded-lg hover:bg-primary-hover transition-colors uppercase">Report</button> */}
                        </div>
                    </div>
                </div>)
            })}
        </>
    )
}

export default ChildrenCard