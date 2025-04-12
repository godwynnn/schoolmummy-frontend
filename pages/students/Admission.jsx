import React from 'react'
import { UseUserContext } from '../../contexts/UserContext'
import Button from '../../components/Button'
import { Link } from 'react-router-dom'


function Admission({ application }) {
    const { user, setUser } = UseUserContext()

    return (
        <section className="section-padding page p-2 px-3">
            <div className="border-bottom uk-width-1-1">
                <p className="text-lg">My application</p>
            </div>
            <div className="course-top-wrap">
                <div className="container col-12 col-md-6 mt-4">
                    {
                        application ?
                            <div className="p-2 border border-gray-200 rounded-2xl">

                                <div className="course-content p-1 rounded-3 uk-position-relative">

                                    <p> <b>Status: </b><span className="text-gray">
                                        {application?.admission_status.capitalize}
                                    </span>
                                    </p>
                                    <p> <b>Class applied for: </b><span className="text-gray">
                                        {application?.class_applied_for.name.capitalize}
                                    </span>
                                    </p>

                                    <p> <b>Campus of choice: </b><span className="text-gray">
                                        {application?.campus.name}
                                    </span>
                                    </p>
                                    <p> <b>Date applied: </b><span className="text-gray">
                                        {application?.date_time_added.date}
                                    </span>
                                    </p>
                                </div>
                                <div className="p-3">
                                    <p className="uk-text-lead">Uploaded documents</p>
                                    <div className="uk-grid uk-grid-match uk-child-width-1-2 m-0" uk-grid>
                                        <div className="p-1">
                                            <div className="p-2 border rounded-3">
                                                <p className="uk-text-bold">Passport photograph</p>
                                                <img src="{application?.passport_photograph.url}" alt="" className="rounded-3" />
                                            </div>
                                        </div>
                                        <div className="p-1">
                                            <div className="p-2 border rounded-3">
                                                <p className="uk-text-bold">Last report card</p>
                                                <img src="{application?.last_report_card.url}" alt="" className="rounded-3" />
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div> :
                            <div className="mt-5 p-10 rounded-2xl border text-center">
                                <p>Hi <b>{user.first_name}</b>, you currently do not have any application record.
                                    Click on the button below to apply.</p>

                                <p className='mt-10'>
                                    <Link to="/student/select-school" className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-3 px-10 shadow-lg">Apply now</Link>

                                </p>
                            </div>
                    }



                </div>
            </div>

        </section>
    )
}

export default Admission

