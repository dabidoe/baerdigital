import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const reel = '/baer-home-motion-v6.mp4';
export default function HeroSection() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const start = () => {
      const player = video.current;
      if (!player) return;
      if (preference.matches) {
        player.pause();
      } else {
        if (!player.getAttribute('src')) player.src = reel;
        void player.play().catch(() => {});
      }
    };
    start();
    preference.addEventListener('change', start);
    return () => preference.removeEventListener('change', start);
  }, []);

  function toggleReel() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    if (!player.getAttribute('src')) player.src = reel;
    void player.play().catch(() => {});
  }

  return (
    <section id="home" className="cinema-hero" aria-labelledby="studio-headline">
      <div className="cinema-reel">
        <video
          ref={video}
          poster="/baer-home-motion-v6.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
      <div className="cinema-hero-inner">
        <h1 id="studio-headline">Websites, video, and <em>launch campaigns.</em></h1>
      </div>
      <button className="cinema-reel-toggle" type="button" onClick={toggleReel}
        aria-label={playing ? 'Pause studio reel' : 'Play studio reel'}>
        {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
      </button>
    </section>
  );
}
