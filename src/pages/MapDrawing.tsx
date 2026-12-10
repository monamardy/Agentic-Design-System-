// The 04 Map drawing (Figma 121:5671), drawn inline so every fill and stroke uses a map/* token
// and follows Light and Dark. Stroke widths are drawing geometry, like the path data, and match Figma (see docs/map-price-pin-check.md).
const roads = [
  { d: 'M-10 170C80 196 170 140 270 168', w: 7 },
  { d: 'M70 -10C96 190 44 420 124 884', w: 7 },
  { d: 'M-10 520C100 496 216 560 330 596', w: 7 },
  { d: 'M170 884C186 716 262 640 296 470C310 400 276 330 286 250', w: 5 },
  { d: 'M96 380C150 372 200 400 290 392', w: 4 },
  { d: 'M110 760C150 748 210 780 250 770', w: 4 },
  { d: 'M-10 86C60 96 120 70 200 84', w: 4 },
];

export function MapDrawing({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 402 874" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d='M402 0H0V874H402V0Z' fill="var(--map-land-default)" />
      <path d='M262 0C240 110 308 190 286 310C268 420 346 510 334 630C326 730 372 800 402 874V0H262Z' fill="var(--map-water-default)" />
      <path d='M-20 300C40 260 70 330 130 310C190 290 200 230 250 240' stroke="var(--map-building-default)" strokeWidth={56} strokeLinecap="round" />
      <path d='M-20 660C60 640 90 700 170 690C230 682 250 740 300 730' stroke="var(--map-building-default)" strokeWidth={64} strokeLinecap="round" />
      {roads.map((r) => (
        <path key={r.d} d={r.d} stroke="var(--map-road-major-default)" strokeWidth={r.w} strokeLinecap="round" />
      ))}
    </svg>
  );
}
