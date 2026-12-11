import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Bell, Gift, Sparkles, TreePine } from 'lucide-react';

const snowflakes = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: `${(index * 29) % 100}%`,
  size: `${8 + (index % 4) * 3}px`,
  delay: `${(index % 12) * 0.42}s`,
  duration: `${8 + (index % 7) * 1.15}s`,
  drift: `${((index % 5) - 2) * 18}px`,
  opacity: 0.3 + (index % 5) * 0.1,
}));

const bulbs = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  color: ['#f8d477', '#db4050', '#6eb68b', '#b9d8e8'][index % 4],
  delay: `${(index % 7) * 0.17}s`,
}));

export default function ChristmasSeasonalLayer() {
  const [isVisible, setIsVisible] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const scene = useMemo(() => (Math.floor(Date.now() / 1000) % 2 === 0 ? 'tree' : 'gift'), []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setIsReducedMotion(motionQuery.matches);
    updateMotionPreference();
    motionQuery.addEventListener?.('change', updateMotionPreference);

    const showTimer = window.setTimeout(() => setIsVisible(true), 1600);
    const hideTimer = window.setTimeout(() => setIsVisible(false), 6400);
    const loopTimer = window.setInterval(() => {
      setIsVisible(true);
      window.setTimeout(() => setIsVisible(false), 4800);
    }, 15000);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      window.clearInterval(loopTimer);
      motionQuery.removeEventListener?.('change', updateMotionPreference);
    };
  }, []);

  return (
    <div className="christmas-layer" aria-hidden="true">
      <div className="christmas-lights" role="presentation">
        <span className="christmas-light-wire" />
        {bulbs.map((bulb) => (
          <span
            className="christmas-bulb"
            key={bulb.id}
            style={{
              '--bulb-color': bulb.color,
              '--bulb-delay': bulb.delay,
            } as CSSProperties}
          />
        ))}
      </div>

      {!isReducedMotion && (
        <div className="christmas-snowfall">
          {snowflakes.map((flake) => (
            <span
              className="christmas-snowflake"
              key={flake.id}
              style={{
                left: flake.left,
                width: flake.size,
                height: flake.size,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
                opacity: flake.opacity,
                '--snow-drift': flake.drift,
              } as CSSProperties}
            />
          ))}
        </div>
      )}

      <div className={`christmas-pop-up christmas-pop-up-${scene} ${isVisible ? 'is-visible' : ''}`}>
        <div className="christmas-pop-up-glow" />
        {scene === 'tree' ? (
          <div className="christmas-tree-art">
            <Sparkles className="christmas-tree-sparkle" />
            <TreePine className="christmas-tree-icon" />
            <span className="christmas-tree-star">✦</span>
            <span className="christmas-tree-pot" />
            <span className="christmas-tree-tag">AR</span>
          </div>
        ) : (
          <div className="christmas-gift-art">
            <Gift className="christmas-gift-icon" />
            <Bell className="christmas-bell-icon" />
            <span className="christmas-gift-sparkle">✦</span>
          </div>
        )}
        <span className="christmas-pop-up-label">Season’s glow</span>
      </div>
    </div>
  );
}
