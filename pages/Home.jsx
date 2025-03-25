import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UseUserContext } from "../contexts/UserContext";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT

function Home() {

    document.title = "Home - Lyron Energy";
    return (
        <>
            <section className="h-screen w-full overflow-clip relative bg-black">
                <video
                    src='/videos/hero-video.mp4'
                    className="w-auto 
            min-w-full min-h-full max-w-none"
                    muted
                    loop
                    autoPlay
                ></video>
                <div className="absolute top-0  w-full h-full mt-48 lg:mt-56 flex flex-col items-center">
                    <div className="flex flex-col items-center">
                        <p className="lg:text-6xl text-3xl text-white text-center">
                            Optimizing Energy
                        </p>
                        <p className="lg:text-3xl text-xl text-orange-400 mt-5">
                            Saving our planet
                        </p>
                    </div>
                    <div className="flex flex-col lg:flex-row gap-4 text-white lg:mt-56 mt-24 ">
                        <Link
                            className="bg-gray-100 text-sm
                         text-black py-2 px-10 rounded-lg justify-center items-center flex"
                        >
                            Order now
                        </Link>
                        <Link
                            className="lg:border-4 border-2 border-white border-solid text-sm
                        text-white py-2 px-10 rounded-lg bg-[rgba(0,0,0,0.2)]"
                        >
                            Schedule a consultation
                        </Link>
                    </div>
                </div>
            </section>
            <section className="lg:flex-row flex-col flex p-10 mt-20  w-full justify-between lg:items-center">
                <div className="lg:p-20 lg:pr-32 flex-1">
                    <p className="text-5xl text-orange-400 font-bold">Power your way</p>
                    <p className="text-5xl text-orange-600 font-bold mt-5">Your life</p>
                    <p className="mt-5 text-xl text-gray-800">
                        LyronEnergy is the smart energy ecosystem that puts you in control
                        of your own solar power production and management.
                    </p>
                    <p></p>
                </div>
                <div className="flex-[1.5] pt-10 lg:pt-0 ">
                    <div className="relative w-full ">
                        <iframe
                            className="h-full w-full rounded-4xl aspect-video ..."
                            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                        ></iframe>
                    </div>
                </div>
            </section>
            <section className="mt-20">
                <div className="relative h-screen w-full lg:p-20 p-5 rounded-4xl">
                    <iframe
                        className="h-full w-full  aspect-video ..."
                        src="https://www.youtube.com/embed/hw2_hEMgE4o"
                    ></iframe>
                </div>
            </section>
            <section className="lg:flex-row flex-col flex p-10 mt-20 w-full justify-between lg:items-center">
                <div className="lg:p-20 lg:pr-32 flex-1">
                    <p className="text-5xl text-orange-400 font-bold">Power your way</p>
                    <p className="text-5xl text-orange-600 font-bold mt-5">Your life</p>
                    <p className="mt-5 text-xl text-gray-800">
                        LyronEnergy is the smart energy ecosystem that puts you in control
                        of your own solar power production and management.
                    </p>
                    <p></p>
                </div>
                <div className="flex-[1.5] pt-10 lg:pt-0 ">
                    <div className="relative w-full ">
                        <iframe
                            className="h-full w-full rounded-4xl aspect-video ..."
                            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                        ></iframe>
                    </div>
                </div>
            </section>
            <section className="w-full overflow-clip relative bg-black h-[500px] mt-20">
                <video
                    src="videos/hero_video.mp4"
                    className="aspect-video w-auto 
            min-w-full min-h-full max-w-none"
                    loop
                    autoPlay
                ></video>
                <div className="absolute top-0  w-full h-full mt-48 lg:mt-56 flex flex-col items-center">
                    <div className="flex flex-col items-center">
                        <p className="lg:text-6xl text-3xl text-white text-center font-extrabold">
                            Up your game with us
                        </p>
                        <p className="lg:text-3xl text-xl text-orange-400 mt-5 font-semibold">
                            Make that decision today
                        </p>
                    </div>
                </div>
            </section>
            <section className="lg:p-10">
                <div className="mt-10">
                    <p className="lg:text-5xl text-3xl font-bold text-center">
                        Learn more about LyronEnergy
                    </p>
                </div>
                <div className="mt-10 p-10 md:flex-row flex-col justify-center items-center flex gap-8">
                    <div className="rounded-3xl  w-[300px] drop-shadow-2xl bg-white overflow-hidden">
                        <div className="h-40 w-full bg-black ">
                            <video
                                src="videos/hero_video.mp4"
                                className="aspect-video w-full
            min-w-full max-w-none"


                            ></video>
                        </div>
                        <p className=" w-full p-5 py-10">
                            Why Homeowners Love their LyronEnergy Home Smart Energy Ecosystem
                        </p>

                    </div>
                </div>
            </section>
            <section className="lg:flex-row flex-col flex p-10  w-full justify-between lg:items-center">
                <div className="lg:p-20 lg:pr-32 flex-1">
                    <p className="text-5xl text-orange-400 font-bold">Power your way</p>
                    <p className="text-5xl text-orange-600 font-bold mt-5">Your life</p>
                    <p className="mt-5 text-xl text-gray-800">
                        LyronEnergy is the smart energy ecosystem that puts you in control
                        of your own solar power production and management.
                    </p>
                    <div className="flex flex-col lg:flex-row gap-4 text-white  mt-24 ">
                        <Link
                            className=" hover:bg-gray-200 bg-gray-100 text-sm flex-1 h-10
                         text-black py-2 px-10 rounded-lg justify-center items-center flex"
                        >
                            Order now
                        </Link>
                        <Link
                            className="lg:border-4 flex-1 border-2 px-4 border-white border-solid text-sm
                        text-white py-2 rounded-lg  hover:bg-gray-700 bg-black justify-center items-center flex"
                        >
                            Request a quote
                        </Link>
                    </div>
                </div>
                <div className="flex-[1.5] pt-10 lg:pt-0 ">
                    <div className="relative w-full lg:rounded-4xl rounded-2xl overflow-hidden">
                        <img src="images/consultation.jpg" alt="" />
                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;
