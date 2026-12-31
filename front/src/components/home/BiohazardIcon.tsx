// Símbolo biohazard vectorial (usa currentColor).
// Proporciones basadas en la construcción estándar del símbolo (unidad A = 1).
import { useId } from "react";

type Props = {
  className?: string;
  title?: string;
};

const ARMS = [-90, 30, 150];

const point = (angleDeg: number, dist: number) => {
  const a = (angleDeg * Math.PI) / 180;
  return { x: Math.cos(a) * dist, y: Math.sin(a) * dist };
};

export function BiohazardIcon({ className, title = "Biohazard" }: Props) {
  const maskId = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="-27 -27 54 54"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      fill="currentColor"
    >
      <defs>
        <mask id={maskId}>
          <rect x="-27" y="-27" width="54" height="54" fill="black" />
          {/* Lóbulos exteriores: radio 15 a distancia 11 */}
          {ARMS.map((a) => {
            const c = point(a, 11);
            return <circle key={`o${a}`} cx={c.x} cy={c.y} r="15" fill="white" />;
          })}
          {/* Huecos de las medialunas: radio 11 a distancia 15.6 */}
          {ARMS.map((a) => {
            const c = point(a, 15.6);
            return <circle key={`i${a}`} cx={c.x} cy={c.y} r="11" fill="black" />;
          })}
          {/* Separación alrededor del anillo */}
          <circle r="11.25" fill="none" stroke="black" strokeWidth="4.6" />
          {/* Anillo central */}
          <circle r="11.25" fill="none" stroke="white" strokeWidth="2.4" />
          {/* Ranuras a lo largo de cada brazo */}
          {ARMS.map((a) => {
            const p = point(a, 8.5);
            return (
              <line key={`g${a}`} x1="0" y1="0" x2={p.x} y2={p.y} stroke="black" strokeWidth="1" />
            );
          })}
          {/* Hueco central */}
          <circle r="2.8" fill="black" />
        </mask>
      </defs>
      <rect x="-27" y="-27" width="54" height="54" mask={`url(#${maskId})`} />
    </svg>
  );
}
