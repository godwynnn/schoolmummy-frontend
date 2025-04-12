{% load humanize %}

<div className="bg-white col-sm-6 col-lg-4 col-xl-4 p-2">


        <a href="{% url 'classroom_dashboard' %}?id=course.classroom.id" target="_blank" className="btn btn-white uk-text-left border rounded-4">
            <span className="text-dark uk-text-large uk-margin-remove ">course.course.name
          </span> <br>
        {% if not course.course.is_foundation %}
       <span className="text-primary bg-primary-blue-light rounded-pill p-1 px-2">course.level.name </span>  <br>
        
       <span className="text-primary bg-primary-blue-light rounded-pill p-1 px-2">Foundation</span>  <br>

        

        <br>
        <i className="fa fa-circle-notch me-2"></i>

        {% if course.status == 'in progress' %}
        <span className="text-blue">In progress </span>
        {% elif course.status == 'completed' %}
        <span className="text-green"> Completed </span>
        {% elif course.status == 'not started' %}
        <span className="text-gray">
            Not started
        </span> 
        
        </a>

</div>