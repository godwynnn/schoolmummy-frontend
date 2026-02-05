import React from 'react'
import { MapPin } from 'lucide-react'
import { ChevronDown } from 'lucide-react'
import { GraduationCap } from 'lucide-react'
import { Search } from 'lucide-react'
import { School2 } from 'lucide-react'
import { submitRequest } from '../../utils/submitRequest'
import { useState, useEffect, useRef } from 'react'
import SchoolsCard from './components/SchoolsCard'
import CircularLoading from '../../components/CircularLoading'
import { useInView } from "react-intersection-observer";
import CustomSelect from '../../components/CustomSelect'
import Navbar from '../landing/components/Navbar'

function SchoolsList() {
    const [schools, setSchools] = useState([])
    const [filteredQuery, setFilteredQuery] = useState(null)
    const [loading, setLoading] = useState(true)
    const [filterLoading, setFilterLoading] = useState(true)
    const { ref, inView } = useInView()
    const Entries = 6
    const [offset, setOffset] = useState(Entries)
    const [Query, setQuery] = useState()


    useEffect(() => {
        setLoading(true)
        submitRequest({
            url: '/academy/all-schools',
            method: 'GET',
            params: { limit: 6, offset: 0 },
            onSuccess: ((res) => {
                setSchools(res?.profiles)
                setLoading(false)
            })
        })
    }, [])


    const FetchQuery = async (value) => {
        if (value <= 0) {
            setFilteredQuery([])
            setFilterLoading(false)
            return []
        }

        const res = await submitRequest({
            url: '/academy/all-schools',
            method: 'GET',
            params: { limit: 6, offset: 0, q: value }
        })

        return res
    }


    const handleSubmit = async() => {
        setQuery(Query);
        // setSchools(filteredQuery)
        const data = await FetchQuery(Query)
        if (data?.status ==='success'){
            setSchools(data?.profiles)
            setFilteredQuery([])
            setFilterLoading(false)
        }
    }


    const handleChange = async(e) => {
        e.preventDefault()
        setFilterLoading(true)
        setQuery(e.target.value)
        const data = await FetchQuery(e.target.value)
        if (data?.status ==='success'){
            setFilteredQuery(data?.profiles)
            setFilterLoading(false)
        }


    }


    const loadMoreEntries = () => {
        const result = [];
        const res = submitRequest({
            url: "/academy/all-schools",
            method: "GET",
            params: { limit: Entries, offset: offset },
            onSuccess: (res) => {
                setSchools((prev) => [...prev, ...res?.profiles]);
                setOffset((offset) => offset + Entries);
            },
        });
        // res.data.forEach((val, idx) => {
        //   console.log(val)
        //   if (val.questions.length > 0) {
        //     result.push(val)
        //   }
        // })
    };

    useEffect(() => {
        if (inView) {
            loadMoreEntries();
        }
    }, [inView]);

    return (
        <>
          <Navbar/>
            {!loading ?
                <main className="max-w-7xl mx-auto px-6 py-10">
                    {/* <!-- Hero & Search Section --> */}
                  
                    <section className="mb-12">
                        <div className="text-center mb-10">
                            <h1 className="text-4xl font-bold text-teal-800 dark:text-white mb-4 tracking-tight">Discover Learning Spaces</h1>
                            <p className="text-teal-500 dark:text-teal-400 max-w-2xl mx-auto">Explore top-rated schools, institutes, and academies tailored to your child's unique growth journey.</p>
                        </div>
                        <div className="relative bg-white dark:bg-gray-900 p-2 rounded-xl shadow-xl shadow-primary/5 border border-border-light dark:border-gray-800 max-w-4xl mx-auto">
                            <div className="flex flex-col md:flex-row gap-2">
                                <div className="flex-1 relative">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                        <span className="material-symbols-outlined text-primary"><Search /></span>
                                    </div>
                                    <input
                                        value={Query}
                                        onChange={handleChange}
                                        className="w-full outline-none pl-12 pr-4 py-4 bg-transparent border-none focus:ring-0 text-lg placeholder:text-gray-400 dark:text-white" placeholder="Search by school name, keyword or motto..." type="text" />

                                </div>
                                <div className="grid grid-cols-1  max-sm:grid-cols-2 items-center gap-2  p-1">
                                    {/* <button className="flex items-center gap-2 px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                        <span className="material-symbols-outlined text-[20px]"><MapPin /></span>
                                        Location
                                        <span className="material-symbols-outlined text-[16px]"><ChevronDown /></span>
                                    </button> */}


                                    {/* <button className="flex items-center gap-2 px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                        <span className="material-symbols-outlined text-[20px]"><GraduationCap /></span>
                                        Curriculum
                                        <span className="material-symbols-outlined text-[16px]"><ChevronDown /></span>
                                    </button> */}

                                    <button
                                        onClick={handleSubmit}
                                        className="bg-primary max-sm:col-span-2 text-white bg-teal-500 px-8 py-3 rounded-lg font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/20">
                                        Search
                                    </button>
                                </div>
                            </div>

                            {/* Dropdown */}
                            {filteredQuery?.length > 0 && (
                                <ul className="absolute left-0 z-10 mt-2 w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-sm shadow-lg">

                                    <>

                                        {filteredQuery.map((item, index) => (
                                            <li
                                                key={index}
                                                className="px-4 py-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
                                                onClick={() => {
                                                    setQuery(item?.name);
                                                    setSchools([item])
                                                    setFilteredQuery([]);
                                                }}
                                            >
                                                {item?.name}
                                            </li>
                                        ))}
                                    </>

                                </ul>
                            )}
                        </div>
                    </section>
                    {/* <!-- Stats and Quick Filters --> */}
                    <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
                        <h2 className="text-2xl font-bold text-[#0e1a18] dark:text-white">Showing {schools.length} School(s)</h2>
                        <div className="grid  grid-cols-4 max-sm:grid-cols-2 gap-1 overflow-x-auto pb-2 scrollbar-hide">
                            {/* <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold border border-primary/20">All Schools</button> */}
                            {/* <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-white dark:bg-gray-800 border border-border-light dark:border-gray-700 text-sm font-medium text-teal-600 dark:text-teal-300 hover:border-primary transition-colors">Popular Near You</button> */}
                            {/* <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-white dark:bg-gray-800 border border-border-light dark:border-gray-700 text-sm font-medium text-teal-600 dark:text-teal-300 hover:border-primary transition-colors">Recently Added</button> */}
                            {/* <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-white dark:bg-gray-800 border border-border-light dark:border-gray-700 text-sm font-medium text-teal-600 dark:text-teal-300 hover:border-primary transition-colors">Top Rated</button> */}
                        </div>
                    </div>


                    {/* <!-- School Grid --> */}


                    {schools?.length > 0 ?
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* <!-- School Card 1 --> */}
                            <div className="group bg-white dark:bg-gray-900 rounded-xl border border-border-light dark:border-gray-800 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
                                <div className="relative h-48 bg-gray-200 overflow-hidden">
                                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="Modern architecture of a futuristic high school building" ></div>

                                    {/* <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur px-3 py-1 rounded-lg flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-yellow-500 text-sm">star</span>
                                <span className="text-xs font-bold">4.9</span>
                            </div> */}



                                </div>
                                <SchoolsCard schools={schools} />

                            </div>


                        </div>
                        :
                        ''


                    }

                    {/* <!-- Load More --> */}
                    <div className="mt-16 text-center">
                        {/* <button className="px-10 py-4 bg-white dark:bg-white border-2 border-teal-500 hover:border-teal-700 text-teal-500 font-bold rounded-xl transition-all shadow-lg shadow-gray-200/50 dark:shadow-none inline-flex items-center gap-3">
                            Load More Schools
                            <span className="material-symbols-outlined"><ChevronDown /></span>
                        </button> */}
                        <div ref={ref}></div>
                    </div>
                </main>
                :

                <CircularLoading />
            }

        </>
    )
}

export default SchoolsList