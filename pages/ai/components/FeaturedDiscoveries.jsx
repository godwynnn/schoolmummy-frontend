import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Button from "../../../components/Button";

export default function FeaturedDiscoveries({ featured }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const goToSlide = (index) => setActiveSlide(index);

  const nextSlide = () =>
    setActiveSlide((prev) => (prev === featured.length - 1 ? 0 : prev + 1));
  const intervalRef = useRef(null);

  const prevSlide = () =>
    setActiveSlide((prev) => (prev === 0 ? featured.length - 1 : prev - 1));
  // -------------------------------------------------
  // Auto Slide
  // -------------------------------------------------
  useEffect(() => {
    if (!featured.length) return;

    intervalRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev === featured.length - 1 ? 0 : prev + 1));
    }, 6000);

    return () => clearInterval(intervalRef.current);
  }, [featured]);
  return (
    featured.length > 0 && (
      <section className="relative group mb-12">
        <div className="relative w-full h-[400px] sm:h-[450px] md:h-[450px] lg:h-[500px] overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800 shadow-xl">
          {featured.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === activeSlide ? "opacity-100 z-20" : "opacity-0 z-10"
              }`}
            >
              {/* Background */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms] ease-out group-hover:scale-105"
                style={{
                  backgroundImage: `url(${slide?.image_url || "/placeholder.jpg"})`,
                }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/60 to-transparent flex items-center">
                <div className="w-full px-6 sm:px-10 md:px-16">
                  <div className="max-w-2xl mx-auto md:mx-0 text-center md:text-left">
                    <span className="inline-block px-3 py-1 bg-indigo-700 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                      {slide.interest_key}
                    </span>

                    <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 leading-tight">
                      {slide.title}
                    </h2>

                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-200 mb-6 md:mb-8 leading-relaxed font-light">
                      {slide.intro}
                    </p>

                    <Button
                      Icon={ArrowRight}
                      text={"Read More"}
                      to={`/d/${slide.id}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Navigation Arrows – hidden on mobile */}
          <button
            onClick={prevSlide}
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white items-center justify-center hover:bg-primary hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 z-30"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={nextSlide}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white items-center justify-center hover:bg-primary hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 z-30"
          >
            <ChevronRight size={22} />
          </button>

          {/* Dots – fixed layout strategy per breakpoint */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3 md:left-auto md:right-10 md:translate-x-0 z-30">
            {featured.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === activeSlide
                    ? "w-10 bg-white/70 shadow-sm"
                    : "w-2.5 bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    )
  );
}
