import React from 'react'
import ChildReport from './ChildReport'
import { useModalContext } from '../../../contexts/ModalContext'

function ChildrenCard({ children }) {
    const { setModalStatus } = useModalContext()
    return (
        <>
            {children.map((val) => {
                return (<div class="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-primary transition-all group">
                    <div class="p-6 flex flex-col items-center text-center">
                        <div class="relative mb-4">
                            <div class="size-20 rounded-full bg-cover bg-center border-4 border-white shadow-md group-hover:scale-105 transition-transform"></div>
                            <span class="absolute bottom-0 right-0 size-4 bg-green-500 border-2 border-white rounded-full"></span>
                        </div>
                        <h4 class="text-base font-bold text-teal-500">{val?.child?.first_name} {val?.child?.last_name}</h4>
                        <p class="text-xs font-medium text-slate-500 mt-0.5">{`${val?.admission_status?.school?.name || 'no school yet'}`} • Grade 10</p>
                        <div class="flex w-full gap-2 mt-6">
                            <button class="flex-1 px-3 py-2 text-[11px] font-bold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors uppercase">Profile</button>
                            <button
                                onClick={() => setModalStatus(() => ({
                                    isOpen: true,
                                    content: <ChildReport report={val} />,
                                    title: `${val?.child?.first_name} ${val?.child?.last_name} Report`,
                                }))}
                                class="flex-1 px-3 py-2 text-[11px] font-bold bg-teal-500 text-white rounded-lg hover:bg-primary-hover transition-colors uppercase">Report</button>
                        </div>
                    </div>
                </div>)
            })}
        </>
    )
}

export default ChildrenCard