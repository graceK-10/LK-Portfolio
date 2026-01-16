import { useRef, useEffect } from "react";

const ReelTwo = () => {
  const videoRef = useRef(null);

  // ✅ add these lines
  const srcTwo = `${import.meta.env.BASE_URL}reelTwo.mp4`;
  const posterTwo = `${import.meta.env.BASE_URL}poster2.jpg`;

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
      id="reel-two"
      className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center"
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src={srcTwo}
        poster={posterTwo}
        controls
        playsInline
        loop
        preload="auto"
      />
      <div className="absolute inset-0 pointer-events-none bg-black/20" />
    </section>
  );
};

export default ReelTwo;
