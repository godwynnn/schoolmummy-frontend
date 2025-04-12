import React from "react";
import Menu from "./menus";

function SideNav() {
    return (
        <>
            <div className="w-40">

            <div
                id="classroom-side-nav"
                className="h-screen w-40 bg-teal-50 justify-items-center flex flex-col fixed"
            >

                <div className="text-center mt-5 ">
                    <a className="text-center flex justify-items-center items-center flex-col">
                        <img src="/images/lyron_logo.png" className='h-10 w-20' alt="" />
                    </a>
                </div>

                <div className="mt-5 p-2">
                    <div className="">
                        <ul className="flex-col gap-5 flex p-0 uk-padding-remove">
                            <Menu></Menu>
                        </ul>
                    </div>
                </div>
            </div>

            <div
                id="mobile-classroom-side-nav"
                className="uk-height-viewport p-0 uk-hidden@m"
                uk-offcanvas="overlay: true; mode: slide;bg-close:true"
            >
                <div className="uk-offcanvas-bar uk-flex uk-flex-column bg-light p-2 border-end border">
                    <div className="uk-child-width-expand uk-grid-small m-0" uk-grid>
                        <div className="p-0">
                            <a href="{% url 'student_dashboard' %}">
                                <img
                                    src="/media/algoridm/academy-logo.png"
                                    alt=""
                                    className="img-fluid "
                                />
                            </a>
                        </div>
                        <div className="uk-text-right">
                            <button
                                className="btn m-0 rounded-3 p-0 uk-margin-small-right px-3"
                                type="button"
                                uk-toggle="target: #mobile-classroom-side-nav"
                            >
                                <i className="fa fa-times fa-2x text-gray"></i>
                            </button>
                        </div>
                    </div>
                    <div className="mt-5 rounded-5  p-2">
                        <div className="rounded-5 uk-overflow-hidden">
                            <ul className="uk-nav-default" uk-nav>
                                <li className="">
                                    <a
                                        className="btn btn-white p-3 px-1 text-dark uk-child-width-expand uk-grid-small m-0"
                                        uk-grid
                                        href="{% url 'student_dashboard' %}"
                                    >
                                        <i className="fa fa-home uk-margin-small-right uk-width-1-6 m-0"></i>
                                        <span className="uk-text-left  uk-text-normal ">Home</span>{" "}
                                    </a>
                                </li>
                                <li className="">
                                    <a
                                        className="btn btn-white p-3  px-1 text-dark uk-child-width-expand uk-grid-small m-0"
                                        uk-grid
                                        href="{% url 'student_add_course' %}"
                                    >
                                        <i className="fa fa-plus uk-margin-small-right uk-width-1-6 m-0"></i>
                                        <span className="uk-text-left  uk-text-normal ">
                                            Add course
                                        </span>{" "}
                                    </a>
                                </li>
                                <li className="">
                                    <a
                                        className="btn btn-white p-3  px-1 text-dark uk-child-width-expand uk-grid-small m-0"
                                        uk-grid
                                        href="{% url 'student_my_courses' %}"
                                    >
                                        <i className="fa fa-list-check uk-margin-small-right uk-width-1-6 m-0"></i>
                                        <span className="uk-text-left  uk-text-normal ">
                                            My courses
                                        </span>{" "}
                                    </a>
                                </li>
                                <li className="">
                                    <a
                                        className="btn btn-white p-3  px-1 text-dark uk-child-width-expand uk-grid-small m-0"
                                        uk-grid
                                        href="{% url 'student_application' %}"
                                    >
                                        <i className="fa fa-list uk-margin-small-right uk-width-1-6 m-0"></i>
                                        <span className="uk-text-left  uk-text-normal ">
                                            Applications
                                        </span>{" "}
                                    </a>
                                </li>

                                <li className="">
                                    <a
                                        className="btn btn-white p-3  px-1 text-dark uk-child-width-expand uk-grid-small m-0"
                                        uk-grid
                                        href=""
                                    >
                                        <i className="fa fa-chalkboard-teacher uk-margin-small-right uk-width-1-6 m-0"></i>
                                        <span className="uk-text-left uk-text-normal ">
                                            Classrooms
                                        </span>{" "}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </>
    );
}

export default SideNav;
