import React from 'react'
import { Dropdown, DropdownItem, Button } from "flowbite-react";
import { ChevronLeft, ChevronRight, Download, Globe, Lightbulb, MoreHorizontal, MoreVertical, Search } from 'lucide-react'
import CircularLoading from '../../../../components/CircularLoading';

function ContractCard({ filteredStatus, contract, handleStatusUpdate, statusLoading }) {
    return (
        <>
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

                    <CircularLoading  className={'text-sm'}/>
                
                }


            </Dropdown>
        </>
    )
}

export default ContractCard