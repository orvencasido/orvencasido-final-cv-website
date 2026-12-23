import { useState } from 'react';
import { Pause, Play, Snowflake, TreePine } from 'lucide-react';
import './christmas.css';

const greeting = 'Merry Christmas and Happy New Year';

export function ChristmasBanner() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="christmas-banner" data-paused={paused}>
      <span className="christmas-message">{greeting}</span>
      <div className="overflow-hidden flex-1" aria-hidden="true">
        <div className="christmas-track">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="flex items-center justify-around">
              <Snowflake size={17} />
              {greeting}
              <TreePine size={19} />
              ✦
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="grid size-11 place-items-center border-l border-white/25 hover:bg-white/10 focus-visible:outline-offset-[-4px]"
        aria-label={paused ? 'Resume scrolling greeting' : 'Pause scrolling greeting'}
        onClick={() => setPaused(value => !value)}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
