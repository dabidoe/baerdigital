import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const reel = '/baer-launch-reel.mp4';
// The edit is 24 fps. Each stop is the first frame of the following shot.
const credits = [
  { stop: 40, project: 'Paddock Blade', work: 'Aerial cinematography' },
  { stop: 75, project: 'Bremoir Watches', work: 'Product campaign' },
  { stop: 112, project: 'J.P. Morgan', work: 'Corporate interviews' },
  { stop: 145, project: 'Paddock Blade', work: 'Field production' },
  { stop: 181, project: 'Philadelphia Youth Network', work: 'Interview production' },
  { stop: 222, project: 'Character Foundry', work: 'AI character promo' },
  { stop: 245, project: 'Once Upon an AI in Mexico', work: 'AI short film' },
  { stop: Infinity, project: 'Paddock Blade', work: 'Aerial cinematography' },
];

export default function HeroSection() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [credit, setCredit] = useState(credits[0]);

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
          poster="/baer-launch-reel.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={event => {
            const frame = event.currentTarget.currentTime * 24;
            setCredit(credits.find(item => frame < item.stop) ?? credits[0]);
          }}
        />
      </div>
      <div className="cinema-hero-inner">
        <h1 id="studio-headline">Make your launch <em>hard to miss.</em></h1>
        <p className="cinema-hero-description">Websites, video, and launch campaigns.</p>
      </div>
      <div className="cinema-reel-credit" aria-hidden="true">
        <strong>{credit.project}</strong>
        <span>{credit.work}</span>
      </div>
      <button className="cinema-reel-toggle" type="button" onClick={toggleReel}
        aria-label={playing ? 'Pause studio reel' : 'Play studio reel'}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
    </section>
  );
}
