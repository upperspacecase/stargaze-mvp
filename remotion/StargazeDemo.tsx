"use client";

import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";

const NIGHT = "#0A0E27";
const STAR = "#F2EAD3";
const GOLD = "#E8B54A";

// Deterministic pseudo-random for seeded twinkle
const rand = (n: number) => {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

type Star = { x: number; y: number; r: number; seed: number };

const STARS: Star[] = Array.from({ length: 90 }, (_, i) => ({
  x: rand(i + 1) * 1280,
  y: rand(i + 2) * 720,
  r: 0.6 + rand(i + 3) * 1.8,
  seed: i + 7,
}));

const Sky: React.FC = () => {
  const frame = useCurrentFrame();

  // Moon sets over the scene (moves down and fades out)
  const moonY = interpolate(frame, [0, 150], [120, 780], {
    extrapolateRight: "clamp",
  });
  const moonOpacity = interpolate(frame, [0, 110, 150], [0.85, 0.5, 0], {
    extrapolateRight: "clamp",
  });

  // Two clouds that drift across and exit the scene
  const cloud1X = interpolate(frame, [0, 140], [-300, 1600]);
  const cloud1Opacity = interpolate(
    frame,
    [0, 30, 110, 140],
    [0, 0.55, 0.55, 0]
  );
  const cloud2X = interpolate(frame, [0, 150], [300, 1800]);
  const cloud2Opacity = interpolate(
    frame,
    [0, 30, 120, 150],
    [0, 0.4, 0.4, 0]
  );

  return (
    <svg
      viewBox="0 0 1280 720"
      width="100%"
      height="100%"
      style={{ display: "block" }}
    >
      <defs>
        <radialGradient id="skyGrad" cx="50%" cy="40%" r="80%">
          <stop offset="0%" stopColor="#121737" />
          <stop offset="100%" stopColor={NIGHT} />
        </radialGradient>
        <radialGradient id="moonGrad" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFF6DE" />
          <stop offset="100%" stopColor="#D9C48A" />
        </radialGradient>
        <filter id="soft">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>

      <rect width="1280" height="720" fill="url(#skyGrad)" />

      {/* Milky way faint band */}
      <ellipse
        cx="640"
        cy="320"
        rx="700"
        ry="70"
        fill={STAR}
        opacity="0.05"
      />

      {/* Stars with per-frame twinkle */}
      {STARS.map((s, i) => {
        const tw =
          0.5 +
          0.5 *
            Math.sin((frame + s.seed * 13) / (6 + (s.seed % 5))) *
            (0.6 + rand(s.seed) * 0.4);
        return (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={STAR}
            opacity={0.45 + tw * 0.55}
          />
        );
      })}

      {/* Moon setting */}
      <g opacity={moonOpacity}>
        <circle cx="1050" cy={moonY} r="46" fill="url(#moonGrad)" />
        <circle cx="1036" cy={moonY - 8} r="6" fill="#C9B27A" opacity="0.6" />
        <circle cx="1062" cy={moonY + 10} r="4" fill="#C9B27A" opacity="0.5" />
      </g>

      {/* Clouds */}
      <g opacity={cloud1Opacity} transform={`translate(${cloud1X}, 220)`} filter="url(#soft)">
        <ellipse cx="0" cy="0" rx="120" ry="28" fill="#2A2F50" />
        <ellipse cx="70" cy="-10" rx="90" ry="22" fill="#2A2F50" />
        <ellipse cx="-60" cy="10" rx="80" ry="20" fill="#2A2F50" />
      </g>
      <g opacity={cloud2Opacity} transform={`translate(${cloud2X}, 420)`} filter="url(#soft)">
        <ellipse cx="0" cy="0" rx="140" ry="32" fill="#202545" />
        <ellipse cx="90" cy="-14" rx="90" ry="24" fill="#202545" />
        <ellipse cx="-80" cy="16" rx="90" ry="22" fill="#202545" />
      </g>
    </svg>
  );
};

const ScoreBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const score = Math.round(interpolate(frame, [0, 150], [2, 9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));
  const goodness = interpolate(frame, [0, 150], [0, 1], {
    extrapolateRight: "clamp",
  });
  const color = score >= 8 ? GOLD : score >= 5 ? "#C9A85A" : "#6B7291";
  const ringOpacity = 0.25 + goodness * 0.55;

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: 40,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "14px 22px",
        background: "rgba(10,14,39,0.72)",
        border: `1px solid ${color}`,
        borderRadius: 999,
        boxShadow: `0 0 40px rgba(232,181,74,${ringOpacity * 0.4})`,
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: "50%",
          border: `3px solid ${color}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color,
          fontFamily: "Inter, sans-serif",
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: -0.5,
        }}
      >
        {score}
      </div>
      <div style={{ fontFamily: "Inter, sans-serif", color: STAR }}>
        <div style={{ fontSize: 12, opacity: 0.6, letterSpacing: 1.5 }}>
          TONIGHT'S SCORE
        </div>
        <div style={{ fontSize: 16, fontWeight: 600 }}>
          {score}/10 {score >= 8 ? "· worth the drive" : "· hold"}
        </div>
      </div>
    </div>
  );
};

const EmailCard: React.FC = () => {
  const frame = useCurrentFrame();
  const slide = interpolate(frame, [0, 20], [120, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: 40,
        transform: `translate(-50%, ${slide}px)`,
        opacity,
        width: "min(560px, 82%)",
        background: "#0F1534",
        border: `1px solid ${GOLD}`,
        borderRadius: 16,
        padding: "18px 20px",
        fontFamily: "Inter, sans-serif",
        color: STAR,
        boxShadow: "0 20px 60px rgba(0,0,0,0.55)",
        display: "flex",
        gap: 16,
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 10,
          background: GOLD,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 7l9 6 9-6M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z"
            stroke="#0A0E27"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 11, letterSpacing: 1.5, color: GOLD, marginBottom: 4 }}>
          NEW · STARGAZE ALERT
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 2 }}>
          Tonight · Northumberland Dark Sky Park · 9/10
        </div>
        <div style={{ fontSize: 13, opacity: 0.75 }}>
          Clear 22:30–03:10 · new moon · drive time 48m
        </div>
      </div>
    </div>
  );
};

export const StargazeDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <Sequence from={0} durationInFrames={210}>
        <Sky />
      </Sequence>
      <Sequence from={0} durationInFrames={210}>
        <ScoreBadge />
      </Sequence>
      <Sequence from={150} durationInFrames={60}>
        <EmailCard />
      </Sequence>
    </AbsoluteFill>
  );
};

export default StargazeDemo;
