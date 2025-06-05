import React, { useRef, useEffect, useState } from "react";

const isMobileDevice = () => {
  if (typeof navigator === "undefined") return false;
  return /Mobi|Android|iPhone|iPad|iPod|Windows Phone/i.test(
    navigator.userAgent
  );
};

const AutoPlayVideo = ({ src, ...props }) => {
  const videoRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const isMobile = isMobileDevice();

  useEffect(() => {
    if (isMobile) return; // Disable autoplay/lazy logic on mobile

    const video = videoRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        } else {
          if (video) video.pause();
        }
      },
      { threshold: 0.5 }
    );

    if (video) observer.observe(video);

    return () => {
      if (video) observer.unobserve(video);
    };
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile && isInView && videoRef.current?.paused) {
      videoRef.current.play().catch((err) => {
        console.error("Autoplay failed:", err);
      });
    }
  }, [isInView, isMobile]);

  return (
    <div className="flex flex-col items-center w-full">
      <video
        ref={videoRef}
        src={isMobile ? src : isInView ? src : undefined}
        muted
        playsInline
        className="rounded-2xl"
        preload={isMobile ? "auto" : "none"}
        controls
        {...props}
      />
    </div>
  );
};

export default AutoPlayVideo;
