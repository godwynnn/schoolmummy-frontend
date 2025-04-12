{% load humanize %}

<div className="uk-width-1-2@m uk-width-1-1 course" name="course.name" uk-height-match>
    <div className="course-grid course-style-3 bg-white rounded-5 uk-height-1-1">
       
        <div className="course-content">
            <div className="course-meta d-flex justify-content-between mb-20">
                <span className="category bg-black rounded-5">course.duration</span>
                
            </div>
            <h3 className="course-title mb-20"> <a href="{% url 'student_course_details' %}?id=course.id" >course.name </a> </h3>
            <p>
                course.short_description
            </p>
         
           <div><span className="label"><i className="fas fa-certificate me-2 text-green"></i></span>  {% for level in course.levels.all %} <span className="p-1  rounded-pill px-2 bg-primary-blue-light text-primary">level.name</span>   {% endfor %}</div>
           <div className="mt-20 d-flex align-items-center justify-content-between">
                <!-- <div className="course-price">₦course.price|floatformat:2|intcomma</div> -->
                <a href="{% url 'student_course_details' %}?id=course.id" className="btn btn-outline-primary bg-primary-blue-light rounded-pill">Learn more</a>
            </div>
        </div>
    </div>
 </div>