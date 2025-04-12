import React from 'react'

function ResultAttendance() {
    return (

        <div className="uk-width-1-3 mt-5">
            <div className="uk-child-width-expand m-0 border-bottom">
                <div className="col-12 p-3 py-1 m-0 uk-position-relative  bg-2">
                    <p className="uk-text-bold font-sm-14 ">ATTENDANCE</p>
                </div>

                <table className='text-gray-800 bg-gray-200 p-5 text-center border'>
                    <thead className='text-gray-800 bg-gray-300 p-5'>
                        <tr> <th className='p-3 border'>TOTAL</th>
                            <th className='p-3 border'>ATTENDED</th>
                            <th className='p-3 border'>ABSENT</th>
                        </tr>

                    </thead>
                    <tbody className=''>
                        <tr className='border'>
                            <td className='p-3 border'>100</td>
                            <td className='p-3 border'>20</td>
                            <td className='p-3 border'>20</td>

                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ResultAttendance