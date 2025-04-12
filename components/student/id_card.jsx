{% extends 'student/base.html' %}
{% block content %}
{% load qr_code %}
<section className="section-instructors p-4 uk-text-center uk-grid m-0 uk-flex-center uk-grid-match" uk-grid>
    <div className="">
        <div className="uk-position-relative" style="width: 300px;height: 420px;">
            <div className="id-card uk-width-1-1 uk-height-1-1" style="background-image: url('/media/algoridm/id_background.png');
            background-size:cover;background-attachment:local;background-repeat: no-repeat;">
                <div className="header">
                    <img src="/media/algoridm/academy-favicon.png" alt="" style="width: 20px;margin: 0;">
                    <p className="text-dark font-sm-14">Algoridm Academy</p>
                </div>
                <div className="uk-flex uk-flex-row mt-5">
                    <div className="uk-width-1-2">
                        <img src="request.user.avatar.url" style="width: 120px;height:160px ;" 
                        className="rounded-2 border border-2 border-primary">
                    </div>
                    <div className="uk-width-1-2 uk-text-left p-0">

                        <div>
                            <p className="uk-text-bold text-dark ">student.current_class</p>
                        </div>

                        <div className="bg-primary p-2 py-1 rounded-3">
                            <p className="text-white uk-text-bold" style="line-height: 1.5;">request.user.first_name</p>
                            <p className="text-white" style="line-height: 1.5;">request.user.last_name</p>
                        </div>

                    </div>

                </div>
                <div className="qr-code uk-text-center uk-position-bottom-right m-1">

                    <img src="qr_code" alt="" style="width: 100px;">

                </div>
                <!-- <p className="font-sm-10 uk-text-bold mt-2">student.sidn</p> -->
            </div>
        </div>
    </div>
    <div className="">
        <div className="" style="width: 300px;height: 420px;">
            <div className="id-card uk-width-1-1 uk-height-1-1 position-relative uk-overflow-hidden" style="">
                <img src="/media/algoridm/id_background.png" alt="" className="uk-position-bottom-left"
                    style="z-index: 1;filter: grayscale();opacity: 0.3; min-width: 750px !important;">
                <div className="uk-position-relative" style="z-index: 2;">
                    <div className="header">
                        <img src="/media/algoridm/academy-favicon.png" alt=""
                            style="width: 20px;filter: grayscale();rotate: 180;">
                        <p className="text-gray uk-text-bold">Algoridm Academy</p>
                    </div>
                    <div className="mt-3 uk-text-bold p-3">
                        <p className="font-sm-10" style="line-height: 15px;">This ID card is a proper of Algoridm Academy.
                            If found please return to address below or call the phone number attached.</p>
                        <p className="font-sm-14 mt-2" style="line-height: 22px;">Amatugba Road, Kwai Kwai Junction, Okwuta,
                            Isieke Ibeku, Umuahia, Abia State of Nigeria.</p>
                        <p className="font-sm-14" style="line-height: 25px;">08028857834</p>

                    </div>
                    <div className="uk-width-1-1 text-center">

                        <img src="/media/algoridm/ads-full.png" style="width: 150px;" alt="">
                        <p className="uk-text-bold">Chinecherem A. Mbah</p>
                        <p className="m-0">Head teacher, Algoridm Academy</p>
                    </div>
                    <p className="font-sm-10">www.algoridm.co</p>
                </div>

            </div>
        </div>
    </div>
</section>


{% endblock content %}