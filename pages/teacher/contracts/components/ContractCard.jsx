import React from 'react'
import { Dropdown, DropdownItem, Button } from "flowbite-react";
import { ChevronLeft, ChevronRight, Download, Globe, Lightbulb, MoreHorizontal, MoreVertical, Search } from 'lucide-react'
import CircularLoading from '../../../../components/CircularLoading';
import { formatDateTime } from '../../../../utils/DateTimeFormat';
import { useModalContext } from '../../../../contexts/ModalContext';
import Management from './Management';
import { useNavigate } from 'react-router-dom';



function ContractCard({ filteredStatus, contract, handleStatusUpdate, statusLoading }) {
    const { setModalStatus } = useModalContext();
    const navigate=useNavigate()
    return (
        <>

            <tr className="hover:bg-neutral-50/50 transition-colors group cursor-pointer"
            onClick={()=>navigate(`/contract/${contract?.id}`)}
                
            >
                <td className="px-6">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-neutral-200 flex items-center justify-center font-bold text-xs text-neutral-500">AT</div>
                        <span className="font-medium text-neutral-800">{contract?.child?.first_name} {contract?.child?.last_name}</span>
                    </div>
                </td>
                {/* <td className="px-4 text-neutral-600">Advanced Mathematics</td> */}
                <td className="px-4 text-neutral-500">{formatDateTime(contract?.date_time_created)}</td>
                {/* <td className="px-4">
                                        <div className="flex items-center gap-1.5 text-neutral-600">
                                            <span className="material-symbols-outlined text-[18px]"><Globe/></span>
                                            <span>Online</span>
                                        </div>
                                    </td> */}
                <td className="px-4 font-medium text-neutral-800">N{contract?.proposed_rate}/hr</td>
                <td className="px-4 font-medium text-neutral-800">N{contract?.amount}</td>
                <td className="px-4 text-left">
                    <span className="status-badge-pending px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase">{contract?.status}</span>
                </td>
                {/* <td className="px-0 relative">
                    <div className="flex justify-end-safe relative">
                        <Dropdown
                            className=""
                            placement="right"
                            dismissOnClick={false}

                            label={
                                <Button
                                    outline
                                    className="cursor-pointer border-0 hover:bg-gray-200 hover:text-black h-8 w-4 rounded-full p-0"
                                >
                                    <MoreVertical size={20} className="text-gray-500" />
                                </Button>
                            }
                        >

                            {!statusLoading ?
                                filteredStatus.map((s) => (
                                    <DropdownItem
                                        key={s.value}
                                        onClick={() => handleStatusUpdate(s.value, contract?.id)}
                                    >
                                        {s.title}
                                    </DropdownItem>
                                ))
                                :

                                <CircularLoading className={'text-sm'} />

                            }


                        </Dropdown>



                    </div>
                </td> */}
            </tr>

        </>
    )
}

export default ContractCard