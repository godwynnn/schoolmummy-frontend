import React from 'react'
import { Link } from 'react-router-dom'
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import ThreeDRotation from '@mui/icons-material/ThreeDRotation';

function ResultItem(result) {
    return (
        <div className="p-0 m-0 border-1 border-gray-200 rounded-xl hover:shadow-lg w-[50%]" name=""
            result_id="" >
            <Link to={'/result/view'} className="shadow-none flex flex-row justify-between
             p-5">
                <span>{result.name}JSS 1 First term Result</span>
               {/* <AccessAlarmIcon /> */}
            </Link>
        </div>

    )
}

export default ResultItem

