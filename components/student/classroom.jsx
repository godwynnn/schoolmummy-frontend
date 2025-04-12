{% load humanize %}

<div className="bg-white uk-width-1-3@s uk-width-1-1 mt-2 p-1">


        <a href="{% url 'classroom_dashboard' %}?id=classroom.id" target="_blank" className="uk-width-1-1 btn btn-white uk-text-left border 
        rounded-4 p-3">
            <span className="text-dark uk-margin-remove ">classroom.course.name
          </span> <br>
        {% if not classroom.course.is_foundation %}
       <span className="text-primary bg-primary-blue-light rounded-pill p-1 px-2 uk-text-normal">classroom.level.name </span>  <br>
        
       <span className="text-primary bg-primary-blue-light rounded-pill p-1 px-2 uk-text-normal">Foundation</span>  <br>

        

        <br>
        <i className="fa fa-circle-notch me-2 text-dark"></i>

        {% if classroom.status == 'in progress' %}
        <span className="text-blue">In progress </span>
        {% elif classroom.status == 'completed' %}
        <span className="text-green"> Completed </span>
        {% elif classroom.status == 'not started' %}
        <span className="text-gray">
            Not started
        </span> 
        
        </a>

</div>