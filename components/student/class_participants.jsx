<div className="tab-pane fade show" id="nav-participants" role="tabpanel"
aria-labelledby="nav-participants-tab">
<div className="single-course-details p-3 rounded-4">

    <div className="">
        <div className="p-2 bg-light rounded-4 mb-1">
            <button style="height: 40px;width: 40px;"
                className="btn p-0 rounded-circle btn-light bg-white">
                {% if request.user.avatar %}
                <img src="participant.user.avatar.url" alt=""
                    className="rounded-circle border">
                
                <span className="uk-text-bold text-primary"
                    style="font-size: 18px;">request.user.first_name.0</span>
                

            </button>
            <span>request.user.get_full_name

                <span className="text-gray"> (You)</span> </span>
        </div>

    </div>

    {% for participant in participants %}
    {% if participant.user?.user == request.user?.user %}
    
    <div className="">
        <div className="p-2 bg-light rounded-4 mb-1">
            <button style="height: 40px;width: 40px;"
                className="btn p-0 rounded-circle btn-light bg-white">
                {% if participant.user.avatar %}
                <img src="participant.user.avatar.url" alt=""
                    className="rounded-circle border">
                
                <span className="uk-text-bold text-primary"
                    style="font-size: 18px;">participant.user.first_name.0</span>
                

            </button>
            <span>participant.user.get_full_name
                {% if participant.user?.user == request.user?.user %}
                <span className="text-gray"> (You)</span>  </span>
        </div>
    </div>
    
    {% endfor %}

</div>
</div>