import './MoonIcon.css';

interface MoonIconProps {
  phase: number;
  fraction: number;
  size?: number;
}

function getRotation(phase: number): number {
  if (phase <= 0.5) return (phase / 0.5) * 180;
  return ((phase - 0.5) / 0.5) * 180 + 180;
}

function isWaxing(phase: number): boolean {
  return phase <= 0.5;
}

const MoonIcon: React.FC<MoonIconProps> = ({ phase, fraction, size = 64 }) => {
  const rotation = getRotation(phase);
  const waxing = isWaxing(phase);
  const shadowOpacity = 1 - fraction;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="moon-icon"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <defs>
        <clipPath id="moonClip">
          <circle cx="50" cy="50" r="45" />
        </clipPath>
      </defs>

      <circle cx="50" cy="50" r="45" fill="#e8e0d0" stroke="#c4b8a8" strokeWidth="1" />

      <g clipPath="url(#moonClip)">
        <circle
          cx={waxing ? 50 + 45 * (1 - fraction) : 50 - 45 * (1 - fraction)}
          cy="50"
          r="45"
          fill="#1a1a2e"
          opacity={shadowOpacity * 0.85}
        />
      </g>

      <circle cx="50" cy="50" r="45" fill="none" stroke="#c4b8a8" strokeWidth="1" />

      {fraction > 0.95 && (
        <circle cx="50" cy="50" r="45" fill="none" opacity="0.3">
          <animate attributeName="opacity" values="0.3;0.5;0.3" dur="3s" repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  );
};

export default MoonIcon;
