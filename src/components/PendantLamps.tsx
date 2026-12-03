import React from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint {
  x: number;
  y: number;
  z: number;
}

interface WireEdge {
  a: ProjectedPoint;
  b: ProjectedPoint;
  avgZ: number;
  maxX: number;
  isRightRim?: boolean;
}

interface LampConfig {
  id: string;
  cx: number;
  cordTopY: number;
  topY: number;
  scale: number;
  yaw: number;
  pitch: number;
}

export type LampVariant = "dark" | "lit";

/**
 * Projects a 3D point onto 2D SVG coordinates with subtle perspective.
 */
function projectPoint(
  p: Point3D,
  cx: number,
  topY: number,
  scale: number,
  yaw: number,
  pitch: number
): ProjectedPoint {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const y2 = p.y * cosP - z1 * sinP;
  const z2 = p.y * sinP + z1 * cosP;

  const perspective = 680 / (680 - z2 * scale);

  return {
    x: cx + x1 * scale * perspective,
    y: topY + y2 * scale * perspective,
    z: z2,
  };
}

/**
 * Builds 3D geometric wire-cage edges (back & front sorted) for one pendant lamp.
 */
function buildLampGeometry(config: LampConfig) {
  const { cx, topY, scale, yaw, pitch } = config;
  const sides = 7;

  const topRingRadius = 24;
  const shoulderRadius = 74;
  const waistRadius = 86;
  const bottomRadius = 78;

  const yTop = 0;
  const yShoulder = 34;
  const yWaist = 112;
  const yBottom = 212;

  const ring = (radius: number, y: number, angleOffset = 0): ProjectedPoint[] =>
    Array.from({ length: sides }, (_, i) => {
      const theta = (i / sides) * Math.PI * 2 + angleOffset;
      return projectPoint(
        {
          x: Math.cos(theta) * radius,
          y,
          z: Math.sin(theta) * radius,
        },
        cx,
        topY,
        scale,
        yaw,
        pitch
      );
    });

  const topPts = ring(topRingRadius, yTop, 0.15);
  const shoulderPts = ring(shoulderRadius, yShoulder, 0.15);
  const waistPts = ring(waistRadius, yWaist, 0.28);
  const bottomPts = ring(bottomRadius, yBottom, 0.15);

  const edges: WireEdge[] = [];

  const pushEdge = (a: ProjectedPoint, b: ProjectedPoint) => {
    edges.push({
      a,
      b,
      avgZ: (a.z + b.z) / 2,
      maxX: Math.max(a.x, b.x),
    });
  };

  for (let i = 0; i < sides; i++) {
    const next = (i + 1) % sides;
    const prev = (i - 1 + sides) % sides;
    const skip2 = (i + 2) % sides;

    pushEdge(topPts[i], topPts[next]);
    pushEdge(topPts[i], shoulderPts[i]);
    pushEdge(shoulderPts[i], shoulderPts[next]);

    pushEdge(shoulderPts[i], waistPts[i]);
    pushEdge(waistPts[i], bottomPts[i]);

    pushEdge(shoulderPts[i], bottomPts[next]);
    pushEdge(shoulderPts[i], waistPts[prev]);
    pushEdge(waistPts[i], bottomPts[skip2]);

    pushEdge(bottomPts[i], bottomPts[next]);
  }

  edges.sort((e1, e2) => e1.avgZ - e2.avgZ);

  const maxEdgeX = Math.max(...edges.map((e) => e.maxX));
  for (const edge of edges) {
    if (edge.maxX >= maxEdgeX - 8 * scale && edge.avgZ > -25) {
      edge.isRightRim = true;
    }
  }

  return {
    allEdges: edges,
    backEdges: edges.filter((e) => e.avgZ < 0),
    frontEdges: edges.filter((e) => e.avgZ >= 0),
  };
}

function SinglePendantLamp({
  config,
  variant,
}: {
  config: LampConfig;
  variant: LampVariant;
}) {
  const { id, cx, cordTopY, topY, scale } = config;
  const { allEdges, backEdges, frontEdges } = buildLampGeometry(config);

  const isLit = variant === "lit";
  const strokeBase = (isLit ? 2.9 : 3.8) * scale;
  const socketWidth = 28 * scale;
  const socketHeight = 48 * scale;
  const socketTopY = topY + 6 * scale;
  const bulbTopY = socketTopY + socketHeight - 2 * scale;
  const bulbBottomY = topY + 194 * scale;
  const bulbCenterY = (bulbTopY + bulbBottomY) / 2 + 12 * scale;
  const bulbHalfW = 36 * scale;

  const uid = `${variant}-${id}`;

  const bulbPath = `
    M ${cx - 10 * scale} ${bulbTopY}
    L ${cx + 10 * scale} ${bulbTopY}
    C ${cx + 12 * scale} ${bulbTopY + 26 * scale},
      ${cx + bulbHalfW} ${bulbTopY + 56 * scale},
      ${cx + bulbHalfW} ${bulbTopY + 92 * scale}
    C ${cx + bulbHalfW} ${bulbBottomY - 10 * scale},
      ${cx + 22 * scale} ${bulbBottomY},
      ${cx} ${bulbBottomY}
    C ${cx - 22 * scale} ${bulbBottomY},
      ${cx - bulbHalfW} ${bulbBottomY - 10 * scale},
      ${cx - bulbHalfW} ${bulbTopY + 92 * scale}
    C ${cx - bulbHalfW} ${bulbTopY + 56 * scale},
      ${cx - 12 * scale} ${bulbTopY + 26 * scale},
      ${cx - 10 * scale} ${bulbTopY}
    Z
  `;

  return (
    <g>
      <defs>
        <linearGradient id={`cord-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          {isLit ? (
            <>
              <stop offset="0%" stopColor="#0f0f0f" />
              <stop offset="60%" stopColor="#1c1c1c" />
              <stop offset="100%" stopColor="#3d352e" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#161616" />
              <stop offset="65%" stopColor="#262626" />
              <stop offset="100%" stopColor="#4f4f4f" />
            </>
          )}
        </linearGradient>

        <linearGradient id={`rim-grad-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          {isLit ? (
            <>
              <stop offset="0%" stopColor="#1b1815" />
              <stop offset="45%" stopColor="#3e3329" />
              <stop offset="100%" stopColor="#191614" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#2c2c2c" />
              <stop offset="35%" stopColor="#575757" />
              <stop offset="70%" stopColor="#4a4a4a" />
              <stop offset="100%" stopColor="#292929" />
            </>
          )}
        </linearGradient>

        {isLit ? (
          <>
            <linearGradient id={`copper-socket-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4c2313" />
              <stop offset="28%" stopColor="#a65b38" />
              <stop offset="56%" stopColor="#efae84" />
              <stop offset="78%" stopColor="#f9d2b4" />
              <stop offset="100%" stopColor="#7a3b20" />
            </linearGradient>

            <radialGradient id={`bulb-bloom-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="28%" stopColor="#fff3c7" stopOpacity="0.72" />
              <stop offset="58%" stopColor="#ffd389" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f7b963" stopOpacity="0" />
            </radialGradient>

            <radialGradient id={`bulb-glass-${uid}`} cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="48%" stopColor="#fff8df" />
              <stop offset="82%" stopColor="#ffe1a3" />
              <stop offset="100%" stopColor="#f6bd6f" />
            </radialGradient>

            <filter id={`wall-shadow-${uid}`} x="-40%" y="-20%" width="180%" height="140%">
              <feGaussianBlur stdDeviation={7 * scale} />
            </filter>

            <filter id={`filament-glow-${uid}`} x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation={4 * scale} />
            </filter>
          </>
        ) : (
          <radialGradient id={`bulb-glass-${uid}`} cx="62%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#181818" stopOpacity="0.45" />
            <stop offset="75%" stopColor="#0d0d0d" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1f1f1f" stopOpacity="0.7" />
          </radialGradient>
        )}
      </defs>

      {/* Lit mode: soft cast wall shadow & warm light bloom behind the cage */}
      {isLit && (
        <g>
          <circle
            cx={cx}
            cy={bulbCenterY}
            r={165 * scale}
            fill={`url(#bulb-bloom-${uid})`}
          />
          <g
            transform={`translate(${-34 * scale}, ${14 * scale})`}
            filter={`url(#wall-shadow-${uid})`}
            opacity="0.16"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {allEdges.map((edge, idx) => (
              <line
                key={`shadow-${idx}`}
                x1={edge.a.x}
                y1={edge.a.y}
                x2={edge.b.x}
                y2={edge.b.y}
                stroke="#6e4b32"
                strokeWidth={strokeBase * 1.4}
              />
            ))}
          </g>
        </g>
      )}

      {/* Vertical Hanging Cord */}
      <rect
        x={cx - (isLit ? 1.5 : 1.6) * scale}
        y={cordTopY}
        width={(isLit ? 3.0 : 3.2) * scale}
        height={topY - cordTopY + 10 * scale}
        fill={`url(#cord-grad-${uid})`}
      />

      {/* Back Wire Cage Struts */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {backEdges.map((edge, idx) => (
          <line
            key={`back-${idx}`}
            x1={edge.a.x}
            y1={edge.a.y}
            x2={edge.b.x}
            y2={edge.b.y}
            stroke={isLit ? "#261e19" : "#191919"}
            strokeWidth={strokeBase * 0.92}
          />
        ))}
      </g>

      {/* Lamp Socket */}
      <g>
        <rect
          x={cx - socketWidth * 0.54}
          y={socketTopY}
          width={socketWidth * 1.08}
          height={8 * scale}
          rx={2 * scale}
          fill={isLit ? "#161311" : "#1b1b1b"}
          stroke={isLit ? "#2c241e" : "#2c2c2c"}
          strokeWidth={1 * scale}
        />
        <rect
          x={cx - socketWidth * 0.5}
          y={socketTopY + 7 * scale}
          width={socketWidth}
          height={socketHeight - 13 * scale}
          fill={isLit ? `url(#copper-socket-${uid})` : "#121212"}
          stroke={isLit ? "#61311b" : "#272727"}
          strokeWidth={1.1 * scale}
        />
        {[-0.34, -0.2, -0.06, 0.08, 0.22, 0.36].map((offset, idx) => (
          <line
            key={`flute-${idx}`}
            x1={cx + offset * socketWidth}
            y1={socketTopY + 9 * scale}
            x2={cx + offset * socketWidth}
            y2={socketTopY + socketHeight - 8 * scale}
            stroke={
              isLit
                ? idx >= 3
                  ? "rgba(255, 224, 198, 0.35)"
                  : "rgba(62, 26, 12, 0.35)"
                : idx >= 4
                  ? "#343434"
                  : "#222222"
            }
            strokeWidth={1.2 * scale}
          />
        ))}
        <rect
          x={cx - socketWidth * 0.48}
          y={socketTopY + socketHeight - 7 * scale}
          width={socketWidth * 0.96}
          height={7 * scale}
          rx={1.5 * scale}
          fill={isLit ? "#8e4a2b" : "#181818"}
          stroke={isLit ? "#4c2412" : "#2a2a2a"}
          strokeWidth={1 * scale}
        />
      </g>

      {/* Vintage Teardrop Edison Bulb */}
      <g>
        {isLit && (
          <circle
            cx={cx}
            cy={bulbCenterY}
            r={58 * scale}
            fill="#fff8dc"
            opacity="0.7"
            filter={`url(#filament-glow-${uid})`}
          />
        )}

        <path
          d={bulbPath}
          fill={`url(#bulb-glass-${uid})`}
          stroke={isLit ? "#ffefc8" : "#282828"}
          strokeWidth={(isLit ? 1.4 : 1.6) * scale}
        />

        {!isLit && (
          <path
            d={`
              M ${cx + bulbHalfW * 0.72} ${bulbTopY + 62 * scale}
              C ${cx + bulbHalfW * 0.94} ${bulbTopY + 80 * scale},
                ${cx + bulbHalfW * 0.92} ${bulbBottomY - 22 * scale},
                ${cx + 16 * scale} ${bulbBottomY - 5 * scale}
            `}
            fill="none"
            stroke="#3a3a3a"
            strokeWidth={1.1 * scale}
            strokeLinecap="round"
            opacity="0.7"
          />
        )}

        <line
          x1={cx}
          y1={bulbTopY + 4 * scale}
          x2={cx}
          y2={bulbTopY + 38 * scale}
          stroke={isLit ? "#ffd99a" : "#232323"}
          strokeWidth={1.5 * scale}
        />
        <path
          d={`
            M ${cx - 5 * scale} ${bulbTopY + 38 * scale}
            L ${cx - 8 * scale} ${bulbTopY + 86 * scale}
            Q ${cx} ${bulbTopY + 96 * scale} ${cx + 8 * scale} ${bulbTopY + 86 * scale}
            L ${cx + 5 * scale} ${bulbTopY + 38 * scale}
          `}
          fill="none"
          stroke={isLit ? "#ffffff" : "#272727"}
          strokeWidth={(isLit ? 2 : 1.1) * scale}
          strokeLinecap="round"
        />
      </g>

      {/* Front Wire Cage Struts */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {frontEdges.map((edge, idx) => (
          <line
            key={`front-${idx}`}
            x1={edge.a.x}
            y1={edge.a.y}
            x2={edge.b.x}
            y2={edge.b.y}
            stroke={
              edge.isRightRim
                ? `url(#rim-grad-${uid})`
                : isLit
                  ? "#171412"
                  : "#232323"
            }
            strokeWidth={edge.isRightRim ? strokeBase * 1.05 : strokeBase}
          />
        ))}
      </g>
    </g>
  );
}

export function PendantLamps({ variant = "dark" }: { variant?: LampVariant }) {
  const lowerLamp: LampConfig = {
    id: "lower",
    cx: 215,
    cordTopY: 0,
    topY: 394,
    scale: 1.13,
    yaw: 0.24,
    pitch: -0.05,
  };

  const upperLamp: LampConfig = {
    id: "upper",
    cx: 365,
    cordTopY: 0,
    topY: 131,
    scale: 1.07,
    yaw: 0.22,
    pitch: -0.05,
  };

  const isLit = variant === "lit";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute top-0 right-2 sm:right-[6%] md:right-[9%] lg:right-[12.5%] h-[36vh] sm:h-[52vh] md:h-[76vh] lg:h-[83vh] w-auto ${
        isLit
          ? "opacity-90 md:opacity-100"
          : "opacity-65 sm:opacity-80 md:opacity-100"
      }`}
    >
      <svg
        viewBox="0 0 540 660"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto overflow-visible"
      >
        <SinglePendantLamp config={upperLamp} variant={variant} />
        <SinglePendantLamp config={lowerLamp} variant={variant} />
      </svg>
    </div>
  );
}
