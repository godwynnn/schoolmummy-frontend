{% load humanize %}

<div className="bg-white col-sm-6 col-lg-4 col-xl-4 p-2">


    <div className="course-content border p-3 rounded-3 uk-position-relative">
        {% if not application.is_paid %}
        <i className="uk-position-top-right mt-3 mx-1 fa fa-circle text-danger"></i>
        
        <p className="text-dark uk-text-large uk-margin-remove"> <a href="#" className="text-dark">application.course.name
            </a> </p>
        {% if not application.course.is_foundation %}
        <p> <span className="text-primary bg-primary-blue-light rounded-pill p-1 px-2">application.level.name </span> </p>
        
        <p> <span className="text-primary bg-primary-blue-light rounded-pill p-1 px-2">Foundation</span> </p>

        
        <i className="fa fa-circle-notch me-2"></i>
        {% if not application.is_paid %}
        <span className="text-warning">Awaiting payment</span>
        {% elif application.status == 'in progress' %}
        <span className="text-blue">In progress </span>
        {% elif application.status == 'completed' %}
        <span className="text-green"> Completed </span>
        {% elif application.status == 'not started' %}
        <span className="text-gray">
            Not started
        </span> 
        
       

        <div className="align-items-center justify-content-between uk-text-right mt-4 row">




            {% if not application.is_paid %}

            <div className="col-6 uk-text-lead uk-text-left">₦application.session.tuition_fee|floatformat:2|intcomma
            </div>
            <div className="col-6"> <a href=""
                    className="btn btn-primary rounded-3 btn-sm">Pay</a></div>


            
        </div>

    </div>
</div>