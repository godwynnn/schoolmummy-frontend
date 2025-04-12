{% extends 'student/base.html' %}
{% load humanize %}
{% block content %}
<section className="woocommerce single page-wrapper pt-4 ">
    <div className="container">
        <div className="row justify-content-center">
            <div className="col-md-7 col-xl-7">

                <div className="uk-overflow-hidden">

                    <p className="uk-text-lead">Add course</p>

                    <p className="font-md uk-text-bold">course.name</p>
                    {% if course.is_foundation %}
                    <p className="">
                        <span className="p-1 border border-2 uk-text-bold border-primary rounded-2 text-primary">Foundation
                            course</span>
                        <span className="bg-dark text-white p-1 rounded-2 px-2 uk-text-bold">Free</span>
                    </p>

                    <div className="mt-5 p-4 rounded-5 bg-info-light">
                        <p>Hi request.user.first_name, <b>course.name</b> is a foundation course and cannot be
                            applied to directly.</p>

                            <p>To apply for it, you need to add a course from one of the following categories 
                                {% for category in course.categories.all %} 
                                <a href="{% url 'student_category_courses' %}?id=category.id"
                                className="btn-outline-primary rounded-pill p-1 btn"
                                title="See all category.name courses"
                                uk-tooltip><b>category.name</b></a>
                                {% endfor %}
                            </p>
                    </div>
                    <p></p>
                    
                    <p className="">
                        <span
                            className="p-1 border border-2 uk-text-bold border-primary rounded-2 text-primary">next_level.name</span>
                    </p>

                    {% if foundation_course_required %}
                    {% if not foundation_course_taken %}
                    <div className="p-4 bg-info-light mt-4 uk-animation-fade rounded-5 uk-position-relative">

                        <p className="mb-2 uk-text-lead">Course requirement</p>
                        <i className="fa fa-chevron-up btn-outline-light text-dark btn uk-position-top-right hide-show-dropdown mt-3 
                        uk-margin-small-right rounded-circle p-3"  style="height: 45px;width: 45px;"></i>
                        <div uk-dropdown="mode:click;" style="left: 0px !important;"
                            className="px-0 py-0  uk-position-relative shadow-none bg-transparent uk-open">
                            <p className="uk-text-justify">Hi request.user.first_name, this course <b>course.name</b> requires that the
                                foundation course
                                <a href="{% url 'student_course_details' %}?id=required_foundation_course.id"
                                    className="btn-outline-primary rounded-pill p-1 btn"
                                    title="Learn more about required_foundation_course.name"
                                    uk-tooltip><b>required_foundation_course.name</b></a> be taken
                                before you can proceed with your course of choice.
                            </p>
                            <p  className="uk-text-justify">You don't have to pay for it but it is necessary that you take the course to gain basic
                                knowledge in
                                required_foundation_course.category.name and to prepare you for your preferred
                                course of
                                choice.</p>
                            <div className="bg-primary-yellow-light p-3 rounded-4">
                                <p>Please note that the foundation course will be added to your application.
                                    Take note of the following dates for the foundation course</p>
                                <p><span className="uk-text-bold">Start date: next_session.foundation_start_date</span>
                                </p>
                                <p><span className="uk-text-bold">Start date: next_session.foundation_end_date</span>
                                </p>
                            </div>
                        </div>

                    </div>
                    
                    
                    <div className="mt-4 border p-3 rounded-3">

                        <form method="post" id="add-course-form" action="{% url 'student_add_course' %}"
                            className="register">

                            {% csrf_token %}

                            <input type="hidden" name="course" value="course.id">


                            <div className="row">
                                <div className="col-xl-12 mt-2">
                                    <div
                                        className="woocommerce-form-row  woocommerce-form-row--wide form-row form-row-wide">


                                        <input type="hidden" className="form-control" name="level"
                                            value="next_level.id">
                                    </div>
                                </div>
                                <div className="col-xl-12 mt-2 ">
                                    <label className="uk-text-lead">Select days</label>
                                    <div className="uk-child-width-1-2 uk-grid uk-margin-remove">

                                        {% for dayperweek in daysperweek %}
                                        <div className="p-1 uk-display-inline-block">

                                            <label for="days-per-weekdayperweek.id"
                                                className="uk-width-1-1 border-secondary btn btn-outline-primary rounded-3 uk-position-relative">
                                                <input type="radio" id="days-per-weekdayperweek.id"
                                                    name="days-per-week" required value="dayperweek.id"
                                                    className="uk-position-top-left mt-2 uk-margin-small-left ">

                                                    <span className="">dayperweek.days</span> <br>
                                                    <span className="">dayperweek.time</span>
                                            </label>

                                        </div>

                                        {% endfor %}
                                    </div>

                                </div>

                                <div className="col-xl-12 mt-2">
                                    <p className="woocommerce-form-row woocommerce-form-row--wide form-row form-row-wide">
                                        <label className="uk-text-lead">Referral code&nbsp;<span
                                                className="required"></span></label>
                                        <input type="text"
                                            className="form-control {% if ref_code or request.user.referred_by %} uk-disabled    "
                                            name="ref_code"
                                            value="{% if request.user.referred_by %}request.user.referred_by{% elif ref_code %}ref_code"
                                            placeholder="Referral code">
                                    </p>
                                </div>



                            </div>

                            <div className="p-3 rounded-3 mt-4 bg-info-light">
                                <p className="uk-text-lead">Upcoming session</p>
                                <p className="uk-margin-remove">Session: next_session.month</p>
                                <p className="uk-margin-remove">Start date: next_session.start_date</p>
                                <p>End date: next_session.end_date</p>
                                <p className=""><span className="uk-text-bold">Fee:</span> <br>
                                    <span
                                        className="uk-text-lead uk-text-bold rounded-5 ">₦next_session.tuition_fee|floatformat:2|intcomma</span>
                                </p>

                            </div>


                            <p className="woocommerce-FormRow form-row mt-4 uk-text-center">
                                <button type="submit" className="btn-primary rounded-3 btn" name="register"
                                    value="Register">Add course</button>
                            </p>



                        </form>
                    </div>
                    


                </div>
            </div>
        </div>
    </div>
</section>
<!--shop register end-->




<script>

    $('#add-course-form').submit(function (e) {
        e.preventDefault();
        var form = new FormData(this);
        $.ajax({
            beforeSend: function () {
                showProgress()
            },
            complete: function () {

                showProgress(value = 100)

            },

            url: "{% url 'student_add_course' %}",
            type: 'post',
            data: form,
            contentType: false,
            cache: false,
            processData: false,
            success: function (response) {
                if (response['success']) {
                    // $('#success-modal-message').empty().append(response['message'])
                    // UIkit.modal($('#success-message-modal')).show();
                    window.location = response['redirect_url'] || "{% url 'student_courses' %}"

                }
                else {
                    $('#danger-modal-message').empty().append(response['message'])

                    UIkit.modal($('#danger-message-modal')).show();
                }


            },
            error: function (xhr, status, error) {

            }
        });


    })


</script>

{% endblock content %}