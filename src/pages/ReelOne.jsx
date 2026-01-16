import { useRef, useEffect } from "react";

const ReelOne = () => {
  const videoRef = useRef(null);

  // ✅ add these lines right here
  const srcOne = `${import.meta.env.BASE_URL}reelOne.mp4`;
  const posterOne = `${import.meta.env.BASE_URL}poster.jpg`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.preload = "auto";
    video.playsInline = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && !video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="reel-one"
      className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center"
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src={srcOne}       // ✅ use base-aware path
        poster={posterOne} // ✅ use base-aware path
        controls
        playsInline
        loop
        preload="auto"
      />
      <div className="absolute inset-0 pointer-events-none bg-black/20" />
    </section>
  );
};

export default ReelOne;
