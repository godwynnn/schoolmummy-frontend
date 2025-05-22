{% extends 'student/base.html' %}
<!--====== Header End ======-->
<!-- Banner Section Start -->
{% block content %}

<!--course section start-->
<section className="section-padding page p-4 ">
    <div className="course-top-wrap">
        <div className="container border-bottom">
            <div className="uk-text-right">
                <a href="{% url 'student_courses' %}" className="btn btn-primary rounded-3">
                    <i className="fa fa-plus uk-margin-small-right"></i> <span className="">Add course</span> </a>
            </div>
            <div className="row justify-content-center mt-4">
                    <p className="text-dark uk-text-lead">My courses</p>
                
                <div className="row align-items-center mb-2">
                    {% comment %} <div className="col-lg-8">
                        <p>Showing 1-6 of 8 reports</p>
                    </div> {% endcomment %}

                </div>
            </div>
        </div>

        <div className="container mt-4">

            <div className="row">
              
                    {% if courses %}
                    {% for course in courses %}
                    {% include 'student/my_course.html' %}
                    <!-- COURSE END -->
                    {% endfor %}
                    
                    <p>No course found</p>
                    
            
            </div>
        </div>
        <!--course-->
</section>
<!--course section end-->

{% endblock content %}