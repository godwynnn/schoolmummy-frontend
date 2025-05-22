{% extends 'student/base.html' %}

{% block content %}

<!--course section start-->
<section className="section-padding page pt-3">
    <div className="course-top-wrap">
        <div className="container">
            <p className="text-dark font-lg uk-text-center">Find that perfect course 
                {% if category %} among <span className="text-primary">"category.name"</span>  courses 
            </p>
            <div className="container-fluid uk-text-center row justify-content-center mt-4">
                <div className="topbar-search col-lg-6">
                    <form method="get" action="#">
                        <input type="text" placeholder="Search our courses" id="search-courses" className="form-control px-3">
                        <label><i className="fa fa-search mx-3"></i></label>
                    </form>
                </div>
            </div>
            <div className="row align-items-center">
                {% comment %} <div className="col-lg-8">
                    <p>Showing 1-6 of 8 reports</p>
                </div> {% endcomment %}


            </div>
        </div>
    </div>

    <div className="container">
        <div className="uk-grid-small uk-child-width-expand p-3" uk-grid uk-height-match>
            {% for course in courses %}
            {% include 'student/course.html' %}

            {% endfor %}
<div className="uk-text-center uk-hidden" id="no-courses">
            <p className="">No course found</p>

</div>


        </div>
    </div>
    <!--course-->
</section>
<!--course section end-->

<script>

    $('#search-courses').on('input', function () {
        var courses_left_counter = 0
        var input = $(this)
        var courses = $('.course').toArray()
        courses.forEach(course => {
            if (course.getAttribute('name').toLowerCase().includes(input.val().toLowerCase())) {
                $(course).removeClass('uk-hidden')
            }

            else {
                $(course).addClass('uk-hidden')

            }

        });
        var courses_left = $('.course').toArray()
        courses_left.forEach(course => {
            if (!$(course).css('display').includes('none')) {
                courses_left_counter+=1
            }

            
        });
       
        if(courses_left_counter){
            $('#no-courses').addClass('uk-hidden')
        }
        else{
            $('#no-courses').removeClass('uk-hidden')
        }
    })
</script>
{% endblock content %}