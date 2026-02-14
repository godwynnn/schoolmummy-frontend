import { Link, useNavigate } from "react-router-dom";

export default function DiscoveryCard({ item }) {
  const navigate = useNavigate();
  return (
    <Link
      key={item.id}
      to={`/d/${item.id}`}
      className="group bg-white rounded-2xl p-4 shadow-soft cursor-pointer hover:shadow-md border border-gray-200 transition-all duration-300 overflow-hidden flex flex-col hover:border-primary/10"
    >
      <div className="flex gap-2 items-center justify-center">
        <div className="relative max-w-30 flex-1">
          <div className="absolute top-4 left-2">
            <p className="bg-indigo-700 text-white text-[10px] font-bold px-2 overflow-hidden py-1.5 max-w-26 rounded-full uppercase tracking-widest shadow-lg">
              {item.interest_key}
            </p>
          </div>
          <div
            className=" h-25 rounded-lg bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
            style={{
              backgroundImage: `url(${item.image_url})`,
            }}
          />
        </div>

        <div className="flex-1 flex flex-col">
          <h3 className="text-lg font-bold mb-3 text-charcoal group-hover:text-primary transition-colors leading-tight">
            {item.title}
          </h3>

          <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">
            {item.intro}
          </p>

          {/* <div className="mt-auto pt-5 border-t border-slate-50 flex items-center justify-between">
              <button className="w-9 h-9 rounded-full flex items-center justify-center text-primary bg-primary/5 hover:bg-primary hover:text-white transition-all">
                <ArrowRight size={16} />
              </button>
            </div> */}
        </div>
      </div>
    </Link>
  );
}
