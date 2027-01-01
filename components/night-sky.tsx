/** Star positions, the same on every render. */
function starField(count: number) {
  let seed = count * 7;
  const next = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return Array.from({ length: count }, () => {
    const left = `${(next() * 100).toFixed(2)}%`;
    const top = `${(next() * 70).toFixed(2)}%`;
    const brightness = next();
    return {
      left,
      top,
      opacity: Number((0.25 + brightness * 0.6).toFixed(2)),
      size: brightness > 0.9 ? 3 : 2,
    };
  });
}

const vortexPosition = {
  right:
    "right-[-12%] top-[-18%] h-[120%] w-[78%] opacity-95 max-[900px]:right-[-50%] max-[900px]:w-[140%]",
  center:
    "left-1/2 top-[-10%] h-[130%] w-[120%] -translate-x-1/2 opacity-70 max-[900px]:w-[140%]",
};

type NightSkyProps = {
  /** Unique on the page: the drawing's gradients and filters are found by ID. */
  id: string;
  stars: number;
  vortex: keyof typeof vortexPosition;
  /** Classes for the moon's place and size. */
  moon: string;
};

/** Decoration behind the content of a `.night` block. */
export function NightSky({ id, stars, vortex, moon }: NightSkyProps) {
  const hole = `${id}-hole`;
  const soft = `url(#${id}-soft)`;
  const softer = `url(#${id}-softer)`;

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <svg className={`absolute ${vortexPosition[vortex]}`} viewBox="0 0 1000 900">
        <defs>
          <radialGradient id={hole}>
            <stop offset="0" stopColor="#020A05" />
            <stop offset=".55" stopColor="#03110A" stopOpacity=".9" />
            <stop offset="1" stopColor="#03110A" stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id={`${id}-softer`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <g transform="translate(560 430) rotate(-28)" fill="none">
          <ellipse rx="470" ry="330" stroke="#1E7A3F" strokeOpacity=".55" strokeWidth="70" filter={softer} />
          <ellipse rx="400" ry="280" stroke="#2FB35B" strokeOpacity=".5" strokeWidth="40" filter={soft} />
          <ellipse rx="340" ry="238" stroke="#7BEA98" strokeOpacity=".45" strokeWidth="10" filter={soft} />
          <ellipse rx="300" ry="208" stroke="#B9F7C6" strokeOpacity=".35" strokeWidth="2" />
          <ellipse rx="262" ry="182" stroke="#5FD982" strokeOpacity=".5" strokeWidth="22" filter={soft} />
          <ellipse rx="215" ry="150" stroke="#C9FAD2" strokeOpacity=".25" strokeWidth="1.5" strokeDasharray="2 9" />
          <ellipse rx="180" ry="126" stroke="#2A9E52" strokeOpacity=".6" strokeWidth="30" filter={soft} />
          <ellipse rx="140" ry="98" stroke="#9BF0B0" strokeOpacity=".3" strokeWidth="1.5" />
          <ellipse rx="170" ry="120" fill={`url(#${hole})`} />
          <path d="M-520 40 C -300 -260, 260 -330, 520 -60" stroke="#C9FAD2" strokeOpacity=".22" strokeWidth="1.5" />
          <path d="M-480 140 C -220 -120, 300 -200, 500 40" stroke="#C9FAD2" strokeOpacity=".14" />
        </g>
      </svg>
      {starField(stars).map(({ left, top, opacity, size }, index) => (
        <i
          key={index}
          className="absolute rounded-full bg-[#e9ffe9]"
          style={{ left, top, opacity, width: size, height: size }}
        />
      ))}
      <div className={`moon ${moon}`} />
    </div>
  );
}
