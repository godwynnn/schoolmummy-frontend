<header className="header-style-1 uk-position-relative p-0 "> 
    <div className="header-navbar navbar-sticky classroom p-0 shadow-none">
        <div className="container-fluid p-1 px-3 m-0">
            <div className="uk-child-width-expand uk-grid-small m-0" uk-grid>
                <div className="p-0 uk-hidden@m">
                    
                        <a href="{% url 'student_dashboard' %}">
                        <img src="/media/resources/algoridm/academy-icon.png" alt="" className="img-fluid" style="width: 40px !important;" />
                    </a> 
                 
                        <button className="btn rounded-3 p-0 uk-margin-small-right px-3 mt-1" type="button"
                            uk-toggle="target: #mobile-classroom-side-nav"><i className="fa fa-bars font-20"> </i></button>
                    </div>

           


                <div className="uk-text-right">
                    {% include 'base/header_items.html' %}

                </div>
            </div>
        </div>

    </div>

</header>
