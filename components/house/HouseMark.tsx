/** The House's mark: an H that is also a house with a lit door. */
export function HouseMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="15 15 66 73" width={size} height={(size * 73) / 66} aria-hidden="true" className={className}>
      <path fill="currentColor" d="M15 36 36 15V43H60V15L81 36V88H60V68a12 12 0 0 0-24 0V88H15Z" />
      <path fill="#F2B544" d="M40 88V68a8 8 0 0 1 16 0V88Z" />
    </svg>
  );
}

/** The same house at night, with the light of its door on the ground. */
export function HouseAtNight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 560" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="spill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2B544" stopOpacity="0.75" /><stop offset="1" stopColor="#F2B544" stopOpacity="0" /></linearGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#F2B544" stopOpacity="0.38" /><stop offset="1" stopColor="#F2B544" stopOpacity="0" /></radialGradient>
      </defs>
      <g fill="#F5F6F4">{[[40, 60, 1.6], [120, 24, 1.1], [205, 78, 1.3], [262, 30, 1.8], [330, 96, 1], [392, 18, 1.3], [470, 70, 1.7], [498, 150, 1.1], [18, 170, 1.2]].map(([x, y, r]) => <circle key={`${x}`} cx={x} cy={y} r={r} opacity="0.75" />)}</g>
      <path fill="#1E4A42" d="M62 208 188 82V250H332V82L458 208V460H332V340a72 72 0 0 0-144 0V460H62Z" />
      <circle cx="260" cy="370" r="230" fill="url(#halo)" className="door-glow" />
      <path fill="#F2B544" d="M212 460V340a48 48 0 0 1 96 0V460Z" />
      <path fill="url(#spill)" d="M212 460H308L430 560H90Z" className="door-glow" />
      <path d="M0 460H212M308 460H520" stroke="#2E5F55" strokeWidth="2" />
    </svg>
  );
}
