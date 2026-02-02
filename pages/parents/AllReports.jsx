import React, { useEffect, useState } from 'react'
import { submitRequest } from '../../utils/submitRequest'
import { useModalContext } from '../../contexts/ModalContext'
import { useUserContext } from '../../contexts/UserContext'
import { formatDateTime } from '../../utils/DateTimeFormat'
import ReportTemplate from '../../components/ReportTemplate'
import { Eye } from 'lucide-react'
import CircularLoading from '../../components/CircularLoading'

function AllReports() {

    const [children, setChildren] = useState([])
    const [childrenReports, setChildrenReports] = useState([])
    const { setModalStatus } = useModalContext()
    const [loading, setLoading] = useState(true)
    const { user } = useUserContext()

    useEffect(() => {
        setLoading(true)
        submitRequest({
            url: '/parent/children',
            method: 'GET',
            onSuccess: (res) => {
                setChildren(res?.data)
                setChildrenReports(
                    res?.children_reports.flatMap(report => report)
                );
                setLoading(false)

            }
        })
    }, [])
    console.log(childrenReports)


    return (
        <>

            {!loading ?
                <main className="flex-1 flex flex-col overflow-y-hidden p-10 bg-white">
                    <h2 className="text-md font-semibold text-[#0e1a18]">Showing {childrenReports.length} Reports</h2>
                    <>
                        {childrenReports?.length !== 0 ?
                            childrenReports.map((val, idx) => {
                                return (
                                    <div
                                        onClick={() => setModalStatus(() => ({
                                            isOpen: true,
                                            content: <ReportTemplate report={val} />,
                                            title: `Academic Performance`,
                                        }))}

                                        key={val?.id} className="flex  max-sm:flex-col mt-2 items-center max-sm:items-start gap-4 px-6 min-h-[80px] py-3 justify-between border rounded-2xl border-teal-200 hover:bg-teal-50 cursor-pointer transition-colors">
                                        <div className="flex items-center gap-4">
                                            {/* <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border-2 border-primary/10" data-alt="Profile photo of Sofia, an English student" ></div> */}
                                            <div className="flex flex-col justify-center">
                                                <p className="text-teal-500 text-base font-semibold leading-normal line-clamp-1">
                                                    {val?.user?.first_name}'s ({val?.academic_cycle?.name}{" "}
                                                    {val?.academic_cycle?.session?.start_year}/
                                                    {val?.academic_cycle?.session?.end_year})
                                                </p>
                                                <p className="text-[#50958a] text-sm font-normal leading-normal">Released • {formatDateTime(val?.generated_at)}</p>
                                            </div>
                                        </div>
                                        <div className="shrink-0 cursor-pointer">
                                            <span className=" hover:text-teal-900  text-teal-400 px-3 max-sm:p-0 rounded-full  font-bold "> <Eye />
                                            </span>

                                        </div>
                                    </div>

                                )

                            })


                            :
                            <p>No Data Found</p>


                        }


                    </>


                </main>

                :
                <CircularLoading />

            }


        </>
    )
}

export default AllReports