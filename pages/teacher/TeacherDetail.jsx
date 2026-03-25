import { Book, Check, History, Mail, MessageCircle, Share2, Star, UserRoundSearchIcon, } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { submitRequest } from '../../utils/submitRequest'
import toastMessage from '../../utils/toast'
import { useModalContext } from '../../contexts/ModalContext'
import Button from '../../components/Button'
import BookTutor from './components/BookTutor'

function TeacherDetail() {
    const { tuid } = useParams()
    const [tutor, setTutor] = useState()
    
    const { setModalStatus } = useModalContext();

    useEffect(() => {
        submitRequest({
            url: `/teacher/find/${tuid}`,
            method: 'GET',
            onSuccess: (res) => {

                setTutor(res?.data)
                // setBookingData((prev) => ({ ...prev, hourly_rate: res?.data?.hourly_rate }))
            },
            onError: (res) => {
                toastMessage('error', res?.message)
            }
        })
    }, [])
    return (
        <>
            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* <!-- Profile Header Banner --> */}
                <div className="relative w-full rounded-2xl overflow-hidden bg-white dark:bg-card-dark shadow-sm border border-slate-200 dark:border-slate-800 mb-8">
                    <div className="h-32 sm:h-48 bg-gradient-to-r from-primary  opacity-90" data-alt="Abstract orange gradient header pattern" ></div>
                    <div className="px-6 pb-6 -mt-12 sm:-mt-16 flex flex-col sm:flex-row items-end sm:items-center justify-between gap-4">
                        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 w-full sm:w-auto text-center sm:text-left">
                            <div className="relative">
                                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl border-4 border-white dark:border-card-dark shadow-lg overflow-hidden bg-white">
                                    <img className="w-full h-full object-cover" data-alt="Professional tutor portrait of Sarah Jenkins" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9hlxi7plGIPUwbrhdKp7FL7KdU_lMQGN4jEyKLg7O9-txqRgVaaquHx093pEHtMU-ajTUmpzfPwK2ewzJ-JBmPZGk-hP-LbPUNQRDAQ7b47qsQ4MNBgIA7rDx9E9uJPZKWPno5vLvrshVz-N3EPBkEudbbc6pf1R7l-boBuh3aU3XgZ9PJMD-mP7dDG9n-k4V8dol0WLtMb61UDZ7rQck7920cER_zZFgHTu28TxDPK4Mhuczbn1X8uhjpSUBInIB01pooBgqW_g" />
                                </div>
                                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-1 rounded-4xl border-4 border-white dark:border-card-dark flex items-center justify-center shadow-md">
                                    <span className="material-symbols-outlined text-sm"><Check /></span>
                                </div>
                            </div>
                            <div className="pb-2">
                                <div className="flex items-center justify-center sm:justify-start gap-2">
                                    <h2 className="text-2xl sm:text-3xl font-bold">{tutor?.user?.first_name} {tutor?.user?.last_name}</h2>
                                    {/* <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full border border-primary/20">VERIFIED TUTOR</span> */}
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Expert GCSE Maths &amp; Physics Tutor</p>
                                <div className="flex items-center justify-center sm:justify-start gap-4 mt-2">
                                    {/* <div className="flex items-center gap-1 text-primary">
                                        <span className="material-symbols-outlined text-base fill-current"><Star /></span>
                                        <span className="font-bold">4.9</span>
                                        <span className="text-slate-400 dark:text-slate-500 font-normal text-sm">(124 reviews)</span>
                                    </div> */}
                                    {/* <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                                        <span className="material-symbols-outlined text-base"><History /></span>
                                        <span className="text-sm">540+ Lessons Taught</span>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                        {/* <div className="flex gap-3 mb-2 w-full sm:w-auto">
                            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-semibold text-sm hover:bg-slate-50 transition-colors">
                                <span className="material-symbols-outlined text-lg"><Mail/></span> Message
                            </button>
                            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-accent-teal text-white font-semibold text-sm hover:opacity-90 transition-opacity">
                                <span className="material-symbols-outlined text-lg"><Share2/></span> Share
                            </button>
                        </div> */}
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* <!-- Main Content Area --> */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* <!-- Navigation Tabs --> */}
                        <div className="border-b border-slate-200 dark:border-slate-800 flex items-center gap-8 overflow-x-auto pb-px">
                            <a className="pb-4 text-sm font-bold text-primary border-b-2 border-primary whitespace-nowrap" href="#about">About Me</a>
                            {/* <a className="pb-4 text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 border-b-2 border-transparent transition-all whitespace-nowrap" href="#education">Education</a> */}
                            <a className="pb-4 text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 border-b-2 border-transparent transition-all whitespace-nowrap" href="#subjects">Subjects</a>
                            {/* <a className="pb-4 text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 border-b-2 border-transparent transition-all whitespace-nowrap" href="#availability">Availability</a> */}
                            <a className="pb-4 text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 border-b-2 border-transparent transition-all whitespace-nowrap" href="#reviews">Reviews</a>
                        </div>
                        {/* <!-- About Me --> */}
                        <section className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800" id="about">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary"><UserRoundSearchIcon /></span>
                                About Me
                            </h3>
                            <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 space-y-4">
                                <p>{tutor?.about}</p>

                            </div>
                        </section>
                        {/* <!-- Education & Qualifications --> */}






                        {/* <!-- Subjects Taught --> */}
                        <section className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800" id="subjects">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary"><Book /></span>
                                Subjects Taught
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                                    <h4 className="font-bold mb-2 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-primary"></span> Mathematics
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="text-xs font-semibold px-2.5 py-1 bg-white dark:bg-slate-700 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">KS3</span>
                                        <span className="text-xs font-semibold px-2.5 py-1 bg-white dark:bg-slate-700 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">GCSE</span>
                                        <span className="text-xs font-semibold px-2.5 py-1 bg-white dark:bg-slate-700 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">A-Level</span>
                                        <span className="text-xs font-semibold px-2.5 py-1 bg-white dark:bg-slate-700 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">Further Maths</span>
                                    </div>
                                </div>
                                <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                                    <h4 className="font-bold mb-2 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-primary"></span> Physics
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="text-xs font-semibold px-2.5 py-1 bg-white dark:bg-slate-700 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">GCSE</span>
                                        <span className="text-xs font-semibold px-2.5 py-1 bg-white dark:bg-slate-700 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">iGCSE</span>
                                        <span className="text-xs font-semibold px-2.5 py-1 bg-white dark:bg-slate-700 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">A-Level</span>
                                        <span className="text-xs font-semibold px-2.5 py-1 bg-white dark:bg-slate-700 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">IB Diploma</span>
                                    </div>
                                </div>
                            </div>
                        </section>



                        {/* <!-- Reviews --> */}
                        <section className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800" id="reviews">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary"><MessageCircle /></span>
                                    Parent Reviews
                                </h3>
                                <button className="text-sm font-bold text-primary hover:underline">See All Reviews</button>
                            </div>
                            <div className="space-y-8">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                        <img className="w-full h-full object-cover" data-alt="Reviewer profile photo - Mark D." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKtPc4jyLdfh_ek1vftZDtG0midlwztcyR5qeQXEH8FuT0NUjrYdyfiZTgIvK3hFLgvezDjXRZ-j_B9j5Jb13hsi35GXpbLYIY1oDwz7tRvxtRnshrWQpKAiKXBxgHOGbefFcddYqBkFKn3XhA3DgH7nDulGxpNuuI81npBCrroKSJuiW9KfMGkZmfQaXZX6r_tOn4b3pFedmEBJhWbF29eodvUnR_xg6zh3JDtziIFhoUSOXq678AruqvfZbVSBXs32d-nZVaw8c" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <h4 className="font-bold">Mark D.</h4>
                                            <span className="text-xs text-slate-400">2 weeks ago</span>
                                        </div>
                                        <div className="flex text-primary mb-2">
                                            <span className="material-symbols-outlined text-sm fill-current">star</span>
                                            <span className="material-symbols-outlined text-sm fill-current">star</span>
                                            <span className="material-symbols-outlined text-sm fill-current">star</span>
                                            <span className="material-symbols-outlined text-sm fill-current">star</span>
                                            <span className="material-symbols-outlined text-sm fill-current">star</span>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm italic">"Sarah has been amazing for our son's GCSE Physics preparation. She really broke down the difficult concepts of forces and waves in a way that finally clicked for him. Highly recommended!"</p>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                        <img className="w-full h-full object-cover" data-alt="Reviewer profile photo - Linda R." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDclHEA8ez5oO-7bGjP9oFrBZEB2qo_E2TSKOnSJjhhJFT0hIw5ylQqMhkRVxcnIjAD5bFqdL8TWPH_Qv-VKDAc8-saPiywhAvCySHMvzEKGzRGQCYqpASuTdjVLL1kmh8gHmd-j8pcrGJ97H2-GfYb2L6fEKxEt23SyiyU1xoYwLRtpT9T5i2R73R4QwUgJ7FUCiUVk_c-s7MHRXfa8QxxksL7dSjYrnYGfrp7awt7zGoxom4JegyHjf1cAjCzV2xGSjEIq-Z0t3E" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <h4 className="font-bold">Linda R.</h4>
                                            <span className="text-xs text-slate-400">1 month ago</span>
                                        </div>
                                        <div className="flex text-primary mb-2">
                                            <span className="material-symbols-outlined text-sm fill-current">star</span>
                                            <span className="material-symbols-outlined text-sm fill-current">star</span>
                                            <span className="material-symbols-outlined text-sm fill-current">star</span>
                                            <span className="material-symbols-outlined text-sm fill-current">star</span>
                                            <span className="material-symbols-outlined text-sm fill-current">star_half</span>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm italic">"Great tutor! Sarah is very patient and organized. My daughter's confidence in maths has grown significantly in just a few months. Thank you!"</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                    {/* <!-- Sticky Sidebar --> */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24 space-y-6">
                            {/* <!-- Booking Card --> */}
                            <div className="bg-white dark:bg-card-dark rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden p-6">
                                <div className="flex items-end justify-between mb-6">
                                    <div>
                                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Hourly Rate</p>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{tutor?.hourly_rate}</span>
                                            <span className="text-slate-500 dark:text-slate-400 font-medium">/ hr</span>
                                        </div>
                                    </div>
                                    {/* <div className="text-right">
                                        <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold px-2 py-1 rounded">ACTIVE NOW</span>
                                    </div> */}
                                </div>

                                <Button
                                    className="w-full bg-teal-500 h-16 text-md text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 mb-4"
                                    text={`Hire ${tutor?.user?.first_name} for your child`}
                                    onClick={() => setModalStatus({
                                        isOpen: true,
                                        title: 'Hire Tutor',
                                        content: <BookTutor tutor={tutor}
                                            // BookingData={BookingData}
                                            // setBookingData={setBookingData} 
                                            />
                                    })}
                                />

                                <p className="text-[11px] text-center text-slate-400 dark:text-slate-500 px-4">
                                    You won't be charged yet. We'll send a booking request to {tutor?.user?.first_name} first.
                                </p>
                            </div>


                            {/* <!-- Trust Signals Card --> */}




                            {/* <!-- Quick Stats --> */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white dark:bg-card-dark p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
                                    <p className="text-xs text-slate-500 mb-1">Response Time</p>
                                    <p className="text-lg font-bold">~2 Hours</p>
                                </div>
                                <div className="bg-white dark:bg-card-dark p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
                                    <p className="text-xs text-slate-500 mb-1">Repeat Students</p>
                                    <p className="text-lg font-bold">45 Parents</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default TeacherDetail