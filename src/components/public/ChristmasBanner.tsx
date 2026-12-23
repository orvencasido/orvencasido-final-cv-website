import { useEffect, useState } from 'react';
import './christmas.css';

const greeting = 'Merry Christmas & Happy New Year';

// Stagger the flakes once and let CSS handle the motion.
const snow = Array.from({ length: 24 }, (_, i) => (
  <span
    key={i}
    style={{
      left: `${2 + (i * 37) % 96}%`,
      width: `${4 + (i * 3) % 5}px`,
      animationDuration: `${12 + (i * 5) % 9}s`,
      animationDelay: `-${(i * 7.3) % 17}s`,
    }}
  />
));

function SantaWorkshop() {
  return (
    <svg width="112" height="52" viewBox="0 0 112 52" fill="none">
      {/* Fir trees behind the parcels */}
      <path fill="#739c80" d="M3 46l8-13H6l10-18 10 18h-5l8 13zm72 0 10-16h-6L91 8l12 22h-6l11 16z"/>
      <path fill="#ffdc8b" d="M91 2l1.6 4.4L97 8l-4.4 1.6L91 14l-1.6-4.4L85 8l4.4-1.6z"/>
      <ellipse cx="56" cy="48" rx="54" ry="2" fill="#b9d8c8"/>
      <g className="santa-wave">
        <path d="M61 40Q73 39 74 26" stroke="#de4044" strokeWidth="9" strokeLinecap="round"/>
        <path d="M69 27l10 2" stroke="ivory" strokeWidth="4" strokeLinecap="round"/>
        <path fill="#ffcb60" d="M71 25q-6-9 0-6l1 1q0-10 6-7 5 3 0 13z"/>
      </g>
      <path fill="#de4044" d="M31 47q1-17 17-17t18 17z"/>
      <path stroke="#382a28" strokeWidth="4" d="M34 44h30"/>
      <rect x="45" y="41" width="8" height="6" rx="1" fill="#ffce62"/>
      <path fill="ivory" d="M32 21Q29 38 49 41Q67 38 65 21Z"/>
      <rect x="35" y="15" width="27" height="15" rx="7" fill="#ffbf91"/>
      <path d="M40 23q2-4 4 0m9 0q2-4 4 0" stroke="#462b27" strokeWidth="1.6" strokeLinecap="round"/>
      <circle cx="49" cy="30" r="3" fill="#802533"/>
      <path d="M49 26q-5-3-12 4 7 4 12-1 5 5 12 1-7-7-12-4" fill="white"/>
      <ellipse cx="49" cy="26" rx="3.5" ry="2.5" fill="#f28168"/>
      <path d="M26 14Q37-11 63 15H35Q34 10 26 14" fill="#ee4144"/>
      <path d="M35 16q13-3 28 0" stroke="ivory" strokeWidth="6" strokeLinecap="round"/>
      <circle cx="26" cy="14" r="4" fill="ivory"/>
      <g className="santa-parcel">
        <rect x="13" y="34" width="24" height="14" rx="2" fill="#cf353b"/>
        <path d="M12 35h26" stroke="#fa6054" strokeWidth="5"/>
        <path d="M25 48V33q-12-1-7-6 4-3 7 6 3-9 7-6 5 5-7 6" stroke="#ffda80" strokeWidth="3"/>
      </g>
      <rect x="78" y="36" width="21" height="12" rx="1" fill="#ffc65c"/>
      <path d="M77 38h23m-12-4v14" stroke="#ec5245" strokeWidth="3"/>
    </svg>
  );
}

export function ChristmasBanner() {
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStill(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  const playing = !still && !paused;
  return (
    <div className="christmas-banner relative" data-paused={paused} data-still={still}>
      <div className="christmas-snow" aria-hidden="true">{snow}</div>
      <span className="christmas-message">{greeting}</span>
      <div className="overflow-hidden flex-1" aria-hidden="true">
        <div className="christmas-track">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="flex items-center justify-around">
              <SantaWorkshop />
              {greeting}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px]"
        aria-label={playing ? 'Pause holiday animations' : 'Play holiday animations'}
        onClick={() => {
          setStill(false);
          setPaused(playing);
        }}
      />
    </div>
  );
}
