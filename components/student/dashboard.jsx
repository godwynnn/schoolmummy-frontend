import React from 'react'

function Dashboard() {
  return (
    <section className="section-instructors p-4">
    <div className="container" uk-grid>
        <div className="uk-width-1-6@s uk-width-1-2 mt-2 p-1">
            <a href="{% url 'student_results' %}" className="uk-height-small btn-primary bg-2 uk-width-1-1 btn uk-text-left shadow-lg
            rounded-4 p-3">
                <span className="text-white uk-margin-remove ">My result
                </span>

                <i className="fa fa-file-invoice fa-2x uk-position-bottom-right mb-3 uk-margin-right"></i>
            </a>

        </div>

        <div className="uk-width-1-6@s uk-width-1-2 mt-2 p-1">
            <a href="{% url 'student_scores' %}" 
            className="uk-button-default uk-height-small btn-primary bg-3 uk-width-1-1 btn uk-text-left shadow-lg
            rounded-4 p-3">
                <span className="text-white uk-margin-remove ">My Scores
                </span>
                <i className="fa fa-calculator fa-2x uk-position-bottom-right mb-3 uk-margin-right"></i>

            </a>

        </div>

        <div className="uk-width-1-6@s uk-width-1-2 mt-2 p-1">


            <a href="{% url 'student_id_card' %}" 
            className="uk-button-default uk-height-small btn-primary bg-4 uk-width-1-1 btn uk-text-left shadow-lg
            rounded-4 p-3">
                <span className="text-white uk-margin-remove ">My ID Card
                </span>
                <i className="fa fa-id-card fa-2x uk-position-bottom-right mb-3 uk-margin-right"></i>

            </a>

        </div>
    </div>
    <div className="container mt-4">

        <div>
            <p className="uk-text-lead uk-text-bold">Your active classrooms</p>

            <div className="uk-child-width-expand uk-grid-small m-0" uk-grid>
                { }

            </div>
        </div>
        <div className="mt-4">

            <div className="bg-light rounded-5 p-4">
                <span className=" uk-text-bold bg-info-light rounded-pill p-2">Announcement</span>

                <p className="mt-4">No announcement for now</p>

            </div>

        </div>

    </div>
</section>

  )
}

export default Dashboard

