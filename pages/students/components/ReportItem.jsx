import { Link } from 'react-router-dom'
function ReportItem({report}) {
    return (
        <div className="p-0 m-0 rounded-xl md:w-md hover:bg-teal-50 border border-gray-100" name=""
            report_id="" >
            <Link to={`/student-area/report/${report.id}`} className="block
             p-2 px-4 ">
                <p className='font-medium'>{report.school_class?.name}</p>
                <p className='text-gray-600 text-sm'>{report.academic_cycle?.name}</p>
               {/* <AccessAlarmIcon /> */}
            </Link>
        </div>

    )
}

export default ReportItem

