import { Link } from 'react-router-dom'
function ReportItem({report}) {
    return (
        <div className="p-0 m-0 border-1 border-gray-200 rounded-xl hover:bg-gray-50" name=""
            report_id="" >
            <Link to={`/student/report/${report.id}`} className="block
             p-5">
                <p className='font-semibold'>{report.class.name}</p>
                <p className='text-neutral-500 text-sm'>{report.academic_cycle.name}</p>
               {/* <AccessAlarmIcon /> */}
            </Link>
        </div>

    )
}

export default ReportItem

