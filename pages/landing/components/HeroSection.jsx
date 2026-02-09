import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative pt-16 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <div className="flex flex-col gap-6 text-center lg:text-left z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 :text-white leading-[1.1]">
              One system for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-700 to-slate-400 :from-slate-200 :to-slate-500">
                school and learning.
              </span>
            </h1>
            <p className="text-lg text-slate-600 :text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Manage your school intelligently. Teach, assess, and track
              students with a premium all-in-one platform designed for the
              modern educational ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-4">
              <Link
                to={"/auth/login"}
                className="h-12 px-6 rounded-lg bg-primary text-slate-900 font-bold text-base hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
              >
                Start Free Trial
                <ArrowRight size={20} />
              </Link>
              {/* <button className="h-12 px-6 rounded-lg bg-white :bg-slate-800 border border-slate-200 :border-slate-700 text-slate-700 :text-slate-200 font-bold text-base hover:bg-slate-50 :hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                <PlayCircle size={20} /> Watch Demo
              </button> */}
            </div>
            <div className="pt-6 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 :text-slate-400">
              <div className="flex items-center gap-1">
                <Check size={18} className="text-primary" />{" "}
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1">
                <Check size={18} className="text-primary" />{" "}
                <span>14-day free trial</span>
              </div>
            </div>
          </div>

          {/* Dashboard Image */}
          <div className="relative lg:ml-10">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-50 :opacity-20 pointer-events-none"></div>
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl opacity-50 :opacity-20 pointer-events-none"></div>
            <div className="relative rounded-xl border border-slate-200 :border-slate-700 bg-white :bg-slate-800 shadow-2xl overflow-hidden transform transition-transform hover:scale-[1.01] duration-500">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 :border-slate-700 bg-slate-50 :bg-slate-900">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="mx-auto text-xs font-mono text-slate-400">
                  schoolmummy.app/dashboard
                </div>
              </div>
              <div
                className="aspect-[4/3] w-full bg-slate-100 :bg-slate-800 relative group overflow-hidden"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDtlsevcfTwo-_viq3GFzxWJ3wgH7Du0G0k47JALuXFZaiUhD2LDg64D0lGd5mzcrv7xbguDvF_mzbPt8sy69z1SPecaWdk7E_obK9sormnZ76nJ5FXFI9lRQ1nLdPqJvufvVxysSHIFUjUaRsecw4qXghO2s1e1v9LDXN0YdOTOGE9SJdN9kC6hZ3SbRD2kJzBc3uVdZonQsuMyjU4v6ykX5s1EvDDUa-sCJi1reHzK7cxT-s2ZV_HNvKqt5pw91cTJ7XbfED5eN8Q')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
