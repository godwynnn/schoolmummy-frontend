{% extends 'student/base.html' %}
<!--====== Header End ======-->
<!-- Banner Section Start -->
{% block content %}


<div className="container border-bottom mt-2 p-3">
    <div className="row justify-content-center">
        <p className="text-dark uk-text-lead uk-text-bold">My Scores
        </p>
    </div>
</div>

<div className="container p-0">
    <div className="container p-3">
        <div className="row">
            <div className="col-xl-12">
                <p className="woocommerce-form-row woocommerce-form-row--wide form-row form-row-wide">

                <div className="uk-position-relative topbar-search ">
                    <label className="uk-position-center-right mx-2"><i className="fa fa-search"></i></label>
                    <input type="text" placeholder="Enter subject name or score to search list" required id="search-student-score"
                        className="form-control uk-width-1-1 px-3 rounded-4 search-list" target="score" target-params="name,ca,test,exam,total">
                        
                </div>
                </p>
            </div>
        </div>
    </div>

    <div className="uk-child-width-expand uk-grid-small m-0 bg-dark text-white" uk-grid>
        <div className="row p-0 m-0 uk-width-1-1">
            <div className="col-5 p-2 py-0 m-0 uk-position-relative ">
                <div className="row p-0 m-0">
                    <div className="col-10 m-0 p-0 ">
                        <p className="p-1 uk-text-bold font-sm-14 text-white">SUBJECT</p>
                    </div>

                </div>
            </div>

            <div className="col-1 text-center border-start p-0">
                <p className="p-1 uk-text-bold font-sm-14 text-white">CA</p>
            </div>
            <div className="col-2 text-center border-start p-0">
                <p className="p-1 uk-text-bold font-sm-14 text-white">TEST</p>
            </div>
            <div className="col-2 text-center border-start p-0">
                <p className="p-1 uk-text-bold font-sm-14 text-white">EXAM</p>
            </div>
            <div className="col-2 text-center border-start p-0">
                <p className="p-1 uk-text-bold font-sm-14 text-white">TOTAL</p>
            </div>
        </div>

    </div>
        {% if scores %}
        <div id="score-container" className="p-0 m-0">
            
            {% for score in scores %}

            <div className="content-modal-btn student-score score p-0 uk-width-1-1 m-0 {% cycle 'bg-light' 'bg-white'   %}"
                id="score_score.id" total="score.total" ca="score.ca" test="score.test" exam="score.exam"   
                name="score.subject.name">
                {% include 'student/score.html' %}
            </div>

            {% endfor %}
        </div>

        
        <p>No scores added yet</p>
        


</div>


{% endblock content %}