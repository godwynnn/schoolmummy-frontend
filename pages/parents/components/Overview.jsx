import { ChevronRight, GraduationCap, LucideBadge, Search, TrendingUp, UserPlus, UserPlus2Icon,IdCard } from 'lucide-react'
import { Link } from 'react-router-dom'
import AddChild from './AddChild'
import Button from '../../../components/Button'


function Overview({ children, setModalStatus, setChildren, user }) {
  // console.log(user)

  const quickActions = [
    {
      title: 'Find Tutor',
      description: 'Browse verified educators',
      url: '/job/teacher/comingsoon',
      icon:GraduationCap
    },
    {
      title: 'View Reports',
      description: 'BTrack academic progress',
      url: '#',
      icon:TrendingUp
    },
    {
      title: 'Find School',
      description: '',
      url: "/parent/schools/find",
      icon:Search
    },
    {
      title: 'ID Card',
      description: '',
      url: '#',
       icon:IdCard
    },
  ]
  return (
    <>


      <div className="p-10 max-sm:p-2 max-w-7xl mx-auto w-full flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <div className='flex  flex-col lg:flex-row  justify-between '>
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-extrabold text-teal-500 tracking-tight">Parent Overview</h2>
              <p className="text-slate-500 text-sm">Monitor progress and manage educational goals for your Kids.</p>
            </div>


            <div className='grid md:grid-cols-2 max-sm:grid-cols-1 gap-5'>


              {/* <Link to={`/parent/schools/find`}
                className=" w-full py-0 h-9 flex items-center justify-center gap-2 rounded-lg col-span-1  px-6 border-2 border-teal-500 bg-white text-teal-500 text-sm font-bold hover:bg-teal-500 hover:text-white transition-all"
              >
                <span className="material-symbols-outlined text-sm"><Search /></span>
                Find School
              </Link> */}

              {/* <Button
                onClick={() => setModalStatus(() => ({
                  isOpen: true,
                  content: <AddChild setChildren={setChildren} setModalStatus={setModalStatus} />,
                  title: `Add Child`,
                }))}
                Icon={UserPlus}
                text={'Add Kid'}
                className='col-span-1 w-full '
              //  className="bg-teal-700 cursor-pointer text-white h-16  justify-center py-2.5 rounded-lg font-semibold text-sm flex items-center hover:bg-primary-hover transition-colors shadow-sm shadow-teal-100"
              /> */}

            </div>



          </div>
          <div className="bg-white border border-teal-300 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-teal-600 shadow-sm">
                <span className="material-symbols-outlined"><LucideBadge /></span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-950">Standard Plan Active</h3>
                <p className="text-slate-600 text-xs">3 Children covered • 1 slot remaining. Upgrade for unlimited access.</p>
              </div>
            </div>
            <a href='/account/upgrade' className="  cursor-pointer bg-teal-500 text-white text-xs font-bold px-5 py-2 rounded-lg transition-colors shadow-sm uppercase tracking-wide">
              Upgrade Plan
            </a>
          </div>
        </div>



        <div className="layout-content-container flex flex-col max-w-[1120px] flex-1">
          {/* <!-- Welcome Section --> */}
          <div className="flex flex-wrap justify-between gap-3 p-4 mb-4">
            <div className="flex min-w-72 flex-col gap-2">
              <h1 className="text-teal-500 text-3xl max-sm:text-2xl font-black leading-tight tracking-[-0.033em]">Welcome back, {user?.first_name}</h1>
              <p className="text-[#50958a] text-lg font-normal leading-normal">Quick actions to manage your children's learning journey</p>
            </div>
          </div>
          {/* <!-- Tri-Color Quick Action Component --> */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-4 max-sm:p-0">
            {/* <!-- Add Child Card --> */}
            <div
              onClick={() => setModalStatus(() => ({
                isOpen: true,
                content: <AddChild setChildren={setChildren} setModalStatus={setModalStatus} />,
                title: `Add Child`,
              }))}
              className="quick-action-card group cursor-pointer bg-white   p-8 max-sm:p-1 rounded-xl flex flex-col items-center text-center gap-6 shadow-[0px_4px_12px_rgba(0,0,0,0.04)] border border-teal-300">
              <div className="w-16 h-16 rounded-full bg-white dark:bg-icon-teal flex items-center justify-center text-icon-teal dark:text-white shadow-sm">
                <span className="material-symbols-outlined text-4xl text-teal-500"><UserPlus2Icon /></span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-teal-700 text-xl font-bold max-sm:text-sm">Add Child</h3>
                <p className="text-teal-500 text-sm font-medium max-sm:font-light max-sm:text-sm">Register a new student</p>
              </div>
              <div className="mt-2 text-gray-400 group-hover:text-icon-teal transition-colors">
                <span className="material-symbols-outlined"><ChevronRight /></span>
              </div>
            </div>


            {/* <!-- Find Tutor Card --> */}
            {quickActions?.map((val,idx) => {
             return <Link key={idx} to={val?.url} className="quick-action-card group cursor-pointer bg-white  p-8 max-sm:p-1 rounded-xl flex flex-col items-center text-center gap-6 shadow-[0px_4px_12px_rgba(0,0,0,0.04)] border border-teal-300 ">
                <div className="w-16 h-16 rounded-full bg-white dark:bg-icon-blue flex items-center justify-center text-icon-blue dark:text-white shadow-sm">
                  <span className="material-symbols-outlined text-4xl text-teal-500" ><val.icon /></span>
                </div>
                <div className="flex flex-col gap-1 max-sm:gap-0">
                  <h3 className="text-teal-700 text-xl font-bold max-sm:text-sm">{val.title}</h3>
                  <p className="text-teal-500 text-sm font-medium max-sm:font-light max-sm:text-sm">{val?.description || 'No description'}</p>
                </div>
                <div className="mt-2 text-icon-blue/40 dark:text-blue-400 group-hover:text-icon-blue transition-colors">
                  <span className="material-symbols-outlined text-gray-400"><ChevronRight /></span>
                </div>
              </Link>

            })}

          </div>




          {/* <!-- Recent Activity Section --> */}
          <h2 className="text-teal-500 text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-10">Recent Activity</h2>
          <div className="flex flex-col bg-white dark:bg-white/5 rounded-xl overflow-hidden shadow-sm border border-black/5 dark:border-white/5">
            {/* <!-- List Item 1 --> */}
            <div className="flex items-center gap-4 px-6 min-h-[80px] py-3 justify-between border-b border-black/5 dark:border-white/5 hover:bg-background-light dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border-2 border-primary/10" data-alt="Profile photo of Alex, a math tutor" ></div>
                <div className="flex flex-col justify-center">
                  <p className="text-teal-500 text-base font-semibold leading-normal line-clamp-1">Math Session with Alex</p>
                  <p className="text-[#50958a] text-sm font-normal leading-normal">Completed 2 hours ago</p>
                </div>
              </div>
              <div className="shrink-0">
                <p className="text-teal-500 text-base font-bold leading-normal">$50.00</p>
              </div>
            </div>
            {/* <!-- List Item 2 --> */}
            <div className="flex items-center gap-4 px-6 min-h-[80px] py-3 justify-between border-b border-black/5 dark:border-white/5 hover:bg-background-light dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border-2 border-primary/10" data-alt="Profile photo of Sofia, an English student" ></div>
                <div className="flex flex-col justify-center">
                  <p className="text-teal-500 text-base font-semibold leading-normal line-clamp-1">English Homework Uploaded</p>
                  <p className="text-[#50958a] text-sm font-normal leading-normal">By Sofia • Yesterday</p>
                </div>
              </div>
              <div className="shrink-0">
                <span className="bg-teal-100 text-teal-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Pending Review</span>
              </div>
            </div>
            {/* <!-- List Item 3 --> */}
            <div className="flex items-center gap-4 px-6 min-h-[80px] py-3 justify-between hover:bg-background-light dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border-2 border-primary/10" data-alt="Science icon for recent session" ></div>
                <div className="flex flex-col justify-center">
                  <p className="text-teal-500 text-base font-semibold leading-normal line-clamp-1">Science Quiz Score: 95%</p>
                  <p className="text-[#50958a] text-sm font-normal leading-normal">Bio-diversity Chapter • 2 days ago</p>
                </div>
              </div>
              <div className="shrink-0">
                <p className="text-teal-500 text-base font-bold leading-normal">Great Job!</p>
              </div>
            </div>
          </div>
        </div>











        {/* <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-xl border border-teal-300 bg-white">
              <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Active Lessons</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-3xl font-black text-teal-500">12</p>
                <span className="text-xs font-bold text-teal-300">+2</span>
              </div>
            </div>
            <div className="p-5 rounded-xl border border-teal-300 bg-white">
              <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Hours Learned</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-3xl font-black text-teal-500">48.5</p>
                <span className="text-xs font-bold text-teal-300">total</span>
              </div>
            </div>
            <div className="p-5 rounded-xl border-2 border-teal-500 bg-primary-light">
              <p className="text-[10px] text-primary uppercase font-extrabold tracking-widest">Reports Ready</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-3xl font-black text-teal-500 text-primary">03</p>
                <span className="material-symbols-outlined text-teal-300 text-sm">priority_high</span>
              </div>
            </div>
            <div className="p-5 rounded-xl border border-teal-300 bg-white">
              <p className="text-[10px] text-teal-300 uppercase font-extrabold tracking-widest">Next Session</p>
              <p className="text-xl font-black text-teal-500 mt-2">TODAY, 2:00 PM</p>
            </div>
          </section> */}
      </div>

    </>
  )
}

export default Overview