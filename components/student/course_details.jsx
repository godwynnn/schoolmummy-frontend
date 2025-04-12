{% extends 'students/base.html' %}

{% block content %}

<section className="page-wrapper p-4">
    <div className="tutori-course-content ">
        <div className="container">
            <div className="row justify-content-center">

                <div className="col-12">
                    <p className="font-md uk-text-bold">course.name</p>
                    {% if course.is_foundation %}
                    <p className="">
                        <span className="p-1 border border-2 uk-text-bold border-primary rounded-2 text-primary">Foundation
                            course</span>
                        <span className="bg-dark text-white p-1 rounded-2 px-2 uk-text-bold">Free</span>
                    </p>
                    
                </div>
                {% if course_applications and course.is_foundation %}

                
                {% if pending %}
                <div className="col-12 mt-4">
                    <button className="bg-light text-gray  rounded-3"><i className="fa fa-plus"></i> Add course</button>
                    <div uk-dropdown="mode:hover;" style="left: 0px !important;width: 200px;"
                        className="p-3 rounded-4 shadow-none bg-gray-dark">
                        <p className="text-white">You already have a running program. Complete it to add
                            another</p>

                    </div>
                </div>
                {% elif in_progress %}
                <div className="col-12 mt-4">
                    <button className="bg-light text-gray  rounded-3"><i className="fa fa-plus"></i> Add course</button>
                    <div uk-dropdown="mode:hover;" style="left: 0px !important;width: 200px;"
                        className="p-3 rounded-4 shadow-none bg-gray-dark">
                        <p className="text-white">You already have a running program on this course. Complete it to add
                            another</p>

                    </div>
                </div>
                {% elif not next_session %}
                <div className="col-12 mt-4">
                    <button className="bg-light text-gray  rounded-3"><i className="fa fa-plus"></i> Add course</button>
                    <div uk-dropdown="mode:hover;" style="left: 0px !important;width: 200px;"
                        className="p-3 rounded-4 shadow-none bg-gray-dark">
                        <p className="text-white">There is no upcoming session yet. Check back later</p>

                    </div>
                </div>
                

                <div className="col-12 mt-4">
                    <a href="{% url 'student_add_course' %}?id=course.id" className="btn btn-primary rounded-3"><i
                            className="fa fa-plus"></i> Add course</a>
                </div>
                
                

                <!-- <p className="uk-text-lead uk-text-bold mt-5 border-bottom text-gray">Summary</p> -->
                <div className="row">
                    <p className="uk-text-bold mt-5 uk-text-lead">Your applications</p>

                    {% if course_applications %}
                    {% for application in course_applications %}
                    <div className="col-lg-6 col-xl-6 col-sm-6 mt-3">
                        <div className="rounded-4 p-3 border bg-white">
                            {% if not application.course.is_foundation %}
                            <p className="uk-text-bold"> <span
                                    className="p-2 bg-primary-blue-light rounded-5 px-4 text-primary">application.level.name</span>
                            </p>
                            
                            <p className=" mt-1"><span className="uk-text-bold uk-margin-small-right"><i
                                        className="far fa-clock"></i> </span>
                                {% if application.course.is_foundation %}
                                application.course.duration
                                
                                application.level.duration
                                
                            </p>
                            <p><span className="uk-text-bold  uk-margin-small-right"> <i
                                        className="fa fa-circle-notch"></i></span> application.status
                            </p>
                        </div>

                    </div>
                    {% endfor %}
                    
                    <div className="col-12 uk-text-center">
                        <p>You have no previous application</p>
                    </div>

                    
                    <div className="col-12">

                    </div>
                </div>
                <div className="row mt-5">

                    <div className="col-lg-12 col-xl-12">


                        <!-- <div className="course-header-wrapper">
                                <div className="course-thumb">
                                    <img src="assets/images/course/lg-course.html" alt="" className="img-fluid w-100">
                                </div>

                                <div className="course-single-header">
                                    <h2 className="course-title">course.name </h2>
                                    <p>course.short_description
                                    </p>
                                    {% if course.student_count == 0 %}

                                    
                                    <div className="course-header-meta">
                                        <ul className="inline-list list-info">

                                            <li><i className="fa fa-user me-2"></i>course.student_count enrolled
                                                students
                                            </li>
                                        </ul>
                                    </div>
                                    
                                </div>
                            </div> -->


                        <div>
                            <ul className="uk-child-width-expand nav nav-tabs course-nav border-bottom" uk-tab id="nav-tab"
                                role="tablist">
                                <li className=""><a className="nav-item nav-link active" id="nav-home-tab" data-bs-toggle="tab"
                                        href="#nav-home" role="tab" aria-controls="nav-home-tab"
                                        aria-selected="true">Description</a></li>
                                <li><a href="#nav-topics" className="nav-item nav-link" id="nav-topics-tab"
                                        data-bs-toggle="tab">Curriculum</a></li>

                            </ul>
                        </div>
                        <div className="tab-content tutori-course-content mt-4" id="nav-tabContent">
                            <div className="tab-pane fade show active" id="nav-home" role="tabpanel"
                                aria-labelledby="nav-home-tab">
                                <div className="single-course-details ">
                                    <p>course.full_description</p>

                                </div>
                            </div>

                            <div className="tab-pane fade" id="nav-topics" role="tabpanel" aria-labelledby="nav-topics-tab">

                                {% if course.is_foundation and modules %}
                                <div className="mt-4">
                                    <ul className="uk-nav-default shadow-none uk-width-1-1 border rounded-3 p-0 overflow-hidden"
                                        uk-nav>
                                        {% for module in modules %}

                                        <li className="uk-parent">
                                            <a href="#"
                                                className="text-dark p-3 {% cycle 'bg-white' 'bg-light' %}">module.subject
                                                <span className=" px-2 bg-primary-blue-light rounded-3 text-dark">
                                                    module.duration_hourhr.module.duration_minutes
                                                    min</span>
                                                {% for topic in topics %}
                                                {% if topic.module.id == module.id %}
                                                {% if forloop.counter < 2 %} <span uk-nav-parent-icon></span>
                                                    

                                                    
                                                    {% endfor %}
                                            </a>

                                            <ul className="uk-nav-sub uk-margin-left">
                                                {% for topic in topics %}
                                                {% if topic.module.id == module.id %}

                                                <li className="p-1 border-bottom">topic.title</li>

                                                
                                                {% endfor %}
                                            </ul>
                                        </li>

                                        {% endfor %}
                                    </ul>

                                </div>
                                {% for level in course.levels.all %}
                                <div className="mt-4" id="nav-level.id">
                                    <ul className="uk-nav-default shadow-none uk-width-1-1 border rounded-3 overflow-hidden"
                                        uk-nav>
                                        <li className="uk-parent ">
                                            <a href="" className="text-dark p-3 uk-text-lead bg-gray">level.name
                                                <span uk-nav-parent-icon></span>
                                            </a>
                                            <ul className="uk-nav-sub p-3 rounded-3">



                                                <ul className="uk-nav-default shadow-none uk-width-1-1 border rounded-3 p-0 overflow-hidden"
                                                    uk-nav>
                                                    {% for module in modules %}
                                                    {% if module.level == level %}
                                                    <li className="uk-parent">
                                                        <a href="#"
                                                            className="text-dark p-3 {% cycle 'bg-white' 'bg-light' %}">module.subject
                                                            <span
                                                                className=" px-2 bg-primary-blue-light rounded-3 text-dark">
                                                                module.duration_hourhr.module.duration_minutes
                                                                min</span>
                                                            {% for topic in topics %}
                                                            {% if topic.module.id == module.id %}
                                                            {% if forloop.counter < 2 %} <span uk-nav-parent-icon>
                                                                </span>
                                                                

                                                                
                                                                {% endfor %}
                                                        </a>

                                                        <ul className="uk-nav-sub uk-margin-left">
                                                            {% for topic in topics %}
                                                            {% if topic.module.id == module.id %}

                                                            <li className="p-1 border-bottom">topic.title</li>

                                                            
                                                            {% endfor %}
                                                        </ul>
                                                    </li>
                                                    
                                                    {% endfor %}
                                                </ul>


                                            </ul>


                                        </li>


                                    </ul>
                                </div>
                                {% endfor %}
                                
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    </div>

</section>

{% endblock content %}