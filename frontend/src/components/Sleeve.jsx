// Tracks have no cover image, so each one gets a record sleeve drawn from its id.
const PALETTES = [
  ["#3d2bd9", "#ffb000", "#f3f2f8"],
  ["#d6336c", "#ffd8a8", "#24185c"],
  ["#0b7a75", "#f3f2f8", "#ffb000"],
  ["#24185c", "#8f7cff", "#ff8787"],
  ["#ffb000", "#24185c", "#f3f2f8"],
];

function hash(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

export default function Sleeve({ id, className = "" }) {
  const h = hash(String(id));
  const [bg, a, b] = PALETTES[h % PALETTES.length];
  const cx = 25 + ((h >>> 4) % 50);
  const cy = 25 + ((h >>> 10) % 50);
  const gap = 7 + ((h >>> 16) % 6);

  return (
    <svg className={`sleeve ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill={bg} />
      {[5, 4, 3, 2, 1].map((n) => (
        <circle key={n} cx={cx} cy={cy} r={n * gap} fill="none" stroke={a} strokeWidth={gap / 2.5} />
      ))}
      <circle cx={100 - cx} cy={100 - cy} r="14" fill={b} />
    </svg>
  );
}
