import React, { useState } from 'react';
import { MOOD_CONFIGS } from '../data/videos';
import { VideoItem } from '../types/orbit';

interface ProceduralCinemaFrameProps {
  video: VideoItem;
  className?: string;
  animateMotion?: boolean;
}

export const ProceduralCinemaFrame: React.FC<ProceduralCinemaFrameProps> = ({
  video,
  className = '',
  animateMotion = false,
}) => {
  const [imageError, setImageError] = useState(false);
  const moodCfg = MOOD_CONFIGS[video.mood];

  if (video.imageUrl && !imageError) {
    return (
      <div className={`relative overflow-hidden bg-[#0a0d16] ${className}`}>
        <img
          src={video.imageUrl}
          alt={`${video.title} — ${video.creator}`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            animateMotion ? 'animate-cinema-drift' : ''
          }`}
        />
      </div>
    );
  }

  const pv = video.proceduralVisual ?? {
    variant: 'eclipse',
    primaryHex: moodCfg.accent,
    secondaryHex: moodCfg.accent,
    tertiaryHex: '#0b0e17',
  };

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 28% 24%, ${pv.primaryHex}33 0%, transparent 55%), radial-gradient(circle at 78% 76%, ${pv.secondaryHex}28 0%, transparent 55%), linear-gradient(145deg, ${pv.tertiaryHex} 0%, #06070d 100%)`,
      }}
    >
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className={`w-full h-full ${animateMotion ? 'animate-cinema-drift' : ''}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${video.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={pv.primaryHex} stopOpacity="0.45" />
            <stop offset="100%" stopColor={pv.secondaryHex} stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {pv.variant === 'eclipse' && (
          <g>
            <circle
              cx="400"
              cy="250"
              r="142"
              fill="none"
              stroke={pv.primaryHex}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <circle
              cx="400"
              cy="250"
              r="98"
              fill={`url(#grad-${video.id})`}
              stroke={pv.secondaryHex}
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <line
              x1="80"
              y1="250"
              x2="720"
              y2="250"
              stroke="#f8fafc"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          </g>
        )}

        {pv.variant === 'prism' && (
          <g>
            <ellipse
              cx="400"
              cy="260"
              rx="290"
              ry="96"
              transform="rotate(-14 400 260)"
              fill="none"
              stroke={pv.primaryHex}
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <ellipse
              cx="400"
              cy="260"
              rx="220"
              ry="72"
              transform="rotate(-14 400 260)"
              fill="none"
              stroke={pv.secondaryHex}
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <path
              d="M 120 340 L 420 130 L 680 310 Z"
              fill={`url(#grad-${video.id})`}
              stroke="#f8fafc"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </g>
        )}

        {pv.variant === 'horizon' && (
          <g>
            <rect
              x="160"
              y="110"
              width="480"
              height="280"
              fill="none"
              stroke="#f8fafc"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
            <line
              x1="160"
              y1="295"
              x2="640"
              y2="295"
              stroke={pv.primaryHex}
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <circle cx="400" cy="210" r="64" fill={`url(#grad-${video.id})`} />
            <line
              x1="400"
              y1="110"
              x2="400"
              y2="390"
              stroke="#f8fafc"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
          </g>
        )}

        {pv.variant === 'meridian' && (
          <g>
            <circle
              cx="400"
              cy="250"
              r="180"
              fill="none"
              stroke={pv.primaryHex}
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
            <circle
              cx="400"
              cy="250"
              r="120"
              fill="none"
              stroke="#f8fafc"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <rect
              x="315"
              y="165"
              width="170"
              height="170"
              transform="rotate(45 400 250)"
              fill={`url(#grad-${video.id})`}
              stroke={pv.secondaryHex}
              strokeOpacity="0.5"
              strokeWidth="1"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
