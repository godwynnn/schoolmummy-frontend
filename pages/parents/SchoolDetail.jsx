import React from 'react'
import { BookOpenTextIcon } from 'lucide-react'
import { Info } from 'lucide-react'
import { School2 } from 'lucide-react'
import { Send } from 'lucide-react'
import { Phone } from 'lucide-react'
import { Mail } from 'lucide-react'
import { Calendar } from 'lucide-react'
import { MapPin } from 'lucide-react'

function SchoolDetail() {
    return (
        <>


            <main class="max-w-7xl mx-auto px-6 py-8">
                {/* <!-- Hero Section --> */}
                <div class="relative w-full h-[400px] rounded-3xl overflow-hidden mb-12 shadow-2xl">
                    <div class="absolute inset-0 bg-cover bg-center" data-alt="Modern high school building with glass facade and trees" ></div>
                    <div class="absolute bottom-0 left-0 p-10 flex items-end gap-6 w-full">
                        <div class="size-32 bg-white rounded-2xl p-2 shadow-xl shrink-0">
                            <div class="w-full h-full bg-primary/10 rounded-xl flex items-center justify-center">
                                <span class=" text-teal-500 text-8xl"><BookOpenTextIcon/></span>
                            </div>
                        </div>
                        <div class="mb-4">
                            <div class="flex items-center gap-2 mb-1">
                                <span class="bg-teal-700 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">Top Rated 2024</span>
                                <div class="flex items-center text-yellow-400">
                                    {/* <span class="material-symbols-outlined text-sm font-fill">star</span> */}
                                    {/* <span class="text-white text-xs font-bold ml-1">4.9 (128 reviews)</span> */}
                                </div>
                            </div>
                            <h1 class="text-4xl font-extrabold text-teal-700 mb-2">Algoridm Academy</h1>
                            <p class="text-teal-500 max-w-2xl font-medium">Empowering the next generation of digital pioneers through STEM-focused education and creative problem solving.</p>
                        </div>
                    </div>
                </div>
                {/* <!-- Layout Grid --> */}
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* <!-- Main Content (Left) --> */}
                    <div class="lg:col-span-8 space-y-12">
                        {/* <!-- Tabs --> */}
                        <div class="flex border-b border-[#f0f4f4] dark:border-gray-800 gap-10">
                            {/* <button class="pb-4 border-b-2 border-primary text-primary font-bold text-sm">About Us</button> */}
                            {/* <button class="pb-4 border-b-2 border-transparent text-[#618989] hover:text-primary font-bold text-sm transition-colors">Facilities</button> */}
                            {/* <button class="pb-4 border-b-2 border-transparent text-[#618989] hover:text-primary font-bold text-sm transition-colors">Programs</button> */}
                            {/* <button class="pb-4 border-b-2 border-transparent text-[#618989] hover:text-primary font-bold text-sm transition-colors">Admissions</button> */}
                        </div>
                        {/* <!-- About Section --> */}
                        <section>
                            <h2 class="text-2xl text-teal-700 font-bold mb-6 flex items-center gap-3">
                                <span class="material-symbols-outlined "><Info/></span>
                                Our Philosophy
                            </h2>
                            <div class="prose dark:prose-invert max-w-none text-lg text-teal-500 leading-relaxed">
                                <p class="mb-4">Founded in 2005, Algoridm Academy has been at the forefront of modern education. We believe that learning should be as dynamic as the world around us. Our curriculum blends rigorous academic standards with hands-on technical training, ensuring every student graduates with both the knowledge and the practical skills to excel in the 21st century.</p>
                                <p>Our campus serves as a living laboratory where students explore robotics, digital arts, and sustainable sciences in a supportive, inclusive environment. We focus on critical thinking, emotional intelligence, and global citizenship.</p>
                            </div>
                        </section>
                        {/* <!-- Facilities Grid --> */}



                        


                        {/* <!-- Academic Programs --> */}
                       
                       
                     {/* <!-- Location Map --> */}
                        <div class="bg-white dark:bg-gray-800/30 rounded-3xl overflow-hidden border border-[#f0f4f4] dark:border-gray-800 shadow-sm">
                            <div class="h-48 bg-gray-200 dark:bg-gray-700 bg-cover bg-center" data-alt="Stylized map showing school location in urban area" data-location="San Francisco" ></div>
                            <div class="p-6">
                                <h3 class="font-bold mb-2 flex items-center text-teal-700 gap-2">
                                    <span class="material-symbols-outlined  text-lg"><MapPin/></span>
                                    Location
                                </h3>
                                <p class="text-sm text-[#618989] mb-4">1200 Innovation Way, Tech Valley, CA 94043</p>
                                <button class="w-full text-teal-500 py-3 rounded-xl border-2 border-teal-500 text-sm font-bold text-primary hover:bg-primary/10 transition-colors">
                                    Get Directions
                                </button>
                            </div>
                        </div>



                    </div>





                    {/* <!-- Sidebar (Right) --> */}
                    <aside class="lg:col-span-4 space-y-8">

                        {/* <!-- Action Card --> */}
                        <div class="p-8 bg-teal-700  rounded-3xl text-white dark:text-black">
                            <h3 class="text-xl font-bold mb-3 flex gap-2"><Info/> How it works</h3>
                            <p className="text-sm text-white  leading-relaxed">
                                        Click 'Request Admission' to share your child's basic profile and academic history with their registrar department.
                                    </p>
                            <button class="w-full mt-2 flex justify-center items-center gap-2 bg-white  text-teal-700 py-4 rounded-xl font-bold hover:brightness-110 transition-all">
                               <Send/> <span>Request Admission</span> 
                            </button>
                        </div>

                        
                        {/* <!-- Quick Stats --> */}
                        <div class="bg-white p-8 rounded-3xl border border-teal-700">
                            <h3 class="text-lg font-bold mb-6">Quick Stats</h3>
                            <div class="grid grid-cols-2 gap-6">
                                {/* <div>
                                    <p class="text-xs text-[#618989] font-bold uppercase tracking-wider mb-1">Student Ratio</p>
                                    <p class="text-2xl font-extrabold text-primary">1 : 12</p>
                                </div> */}


                                <div>
                                    <p class="text-xs text-[#618989] font-bold uppercase tracking-wider mb-1">Est. Year</p>
                                    <p class="text-2xl font-extrabold text-teal-500">2005</p>
                                </div>
                                <div>
                                    <p class="text-xs text-[#618989] font-bold uppercase tracking-wider mb-1">Total Students</p>
                                    <p class="text-2xl font-extrabold text-teal-500">850+</p>
                                </div>
                                <div>
                                    <p class="text-xs text-[#618989] font-bold uppercase tracking-wider mb-1">Success Rate</p>
                                    <p class="text-2xl font-extrabold text-teal-500">98%</p>
                                </div>
                            </div>
                        </div>
                       



                        {/* <!-- Contact Information --> */}
                        <div class="p-6 bg-white dark:bg-gray-800/30 rounded-3xl border border-teal-500 dark:border-gray-800 shadow-sm">
                            <h3 class="font-bold mb-6 text-teal-700">Contact Details</h3>
                            <div class="space-y-4">
                                <div class="flex items-center gap-4">
                                    <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <span class="material-symbols-outlined text-lg"><Phone/></span>
                                    </div>
                                    <div>
                                        <p class="text-xs text-teal-500 font-medium">Main Office</p>
                                        <p class="text-sm font-bold text-teal-700">+1 (555) 000-1234</p>
                                    </div>
                                </div>
                                <div class="flex items-center gap-4">
                                    <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <span class="material-symbols-outlined text-lg"><Mail/></span>
                                    </div>
                                    <div>
                                        <p class="text-xs text-teal-500 font-medium">Admissions</p>
                                        <p class="text-sm font-bold text-teal-700">hello@algoridm.edu</p>
                                    </div>
                                </div>
                                <div class="flex items-center gap-4">
                                    <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <span class="material-symbols-outlined text-lg"><Calendar/></span>
                                    </div>
                                    <div>
                                        <p class="text-xs text-teal-500 font-medium">Visiting Hours</p>
                                        <p class="text-sm font-bold text-teal-700">Mon - Fri: 8:00 - 16:00</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        


                    </aside>
                </div>
            </main>

        </>
    )
}

export default SchoolDetail