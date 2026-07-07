"use client";

/**
 * CertificateTemplate — extreme premium edition
 *
 * NOTE ON FONTS: move this @import into your global CSS (app/globals.css)
 * instead of the inline <style> tag below — html2canvas captures more
 * reliably when fonts are already loaded globally before capture:
 *
 *   @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&family=EB+Garamond:ital@0;1&family=Great+Vibes&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');
 *
 * Canvas is a fixed 1600x1131 (matches the scaled container in page.tsx).
 *
 * FONT/CLIP NOTE: the headline gold text ("Certificate of Completion",
 * academy name, student name) is rendered with SVG <text fill="url(#...)">
 * rather than CSS `background-clip: text`. html2canvas does not reliably
 * support background-clip: text — it frequently paints the full gradient
 * box instead of clipping to the glyphs. SVG gradient fills on <text> ARE
 * well supported by html2canvas (same technique already used for the seal's
 * initial letter and the ornamental frame).
 */

import { forwardRef } from "react";
import type { CSSProperties } from "react";

export interface CertificateData {
  academyName: string;
  studentName: string;
  courseName: string;
  completionDate: string;
  location: string;
  description: string;
  instructorName: string;
  certificateId: string;
}

const WINE = "#6B1530";
const WINE_DARK = "#3F0C1C";
const GOLD = "#B8860B";
const GOLD_LIGHT = "#E4C878";
const INK = "#241A12";
const INK_MUTED = "#5A4A3A";
const PARCHMENT = "#FBF6EA";

function fitFontSize(text: string, base: number, threshold: number, min: number) {
  if (!text) return base;
  if (text.length <= threshold) return base;
  const scaled = base - (text.length - threshold) * (base * 0.018);
  return Math.max(min, Math.round(scaled));
}

/**
 * GoldText — renders a single line of gold "foil" text using an SVG
 * gradient fill instead of CSS background-clip:text, so it rasterizes
 * correctly under html2canvas.
 *
 * `style` should carry positioning only (top/left/right/bottom/width etc).
 * The SVG itself handles horizontal centering via textAnchor="middle" and
 * a viewBox matched to the 1600-wide canvas.
 */
function GoldText({
  text,
  fontFamily,
  fontWeight,
  fontSize,
  letterSpacing = 0,
  fontStyle = "normal",
  style,
}: {
  text: string;
  fontFamily: string;
  fontWeight: number | string;
  fontSize: number;
  letterSpacing?: number;
  fontStyle?: "normal" | "italic";
  style?: CSSProperties;
}) {
  const gradId = `goldTextGrad-${text.replace(/[^a-zA-Z0-9]/g, "").slice(0, 16)}-${fontSize}`;
  const svgHeight = Math.ceil(fontSize * 1.4);

  return (
    <div style={{ position: "absolute", ...style }}>
      <svg
        width="100%"
        height={svgHeight}
        viewBox={`0 0 1600 ${svgHeight}`}
        style={{ overflow: "visible", display: "block" }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#241702" />
            <stop offset="20%" stopColor="#4b3307" />
            <stop offset="40%" stopColor="#7a5a10" />
            <stop offset="58%" stopColor="#b8860b" />
            <stop offset="78%" stopColor="#6b4a08" />
            <stop offset="100%" stopColor="#2d1d03" />
          </linearGradient>
        </defs>
        <text
          x="800"
          y={fontSize}
          textAnchor="middle"
          fontFamily={fontFamily}
          fontWeight={fontWeight}
          fontStyle={fontStyle}
          fontSize={fontSize}
          letterSpacing={letterSpacing}
          fill={`url(#${gradId})`}
        >
          {text}
        </text>
      </svg>
    </div>
  );
}

function OrnamentalSVG({ initial }: { initial: string }) {
  return (
    <svg
      viewBox="0 0 1600 1131"
      width="1600"
      height="1131"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7a5a10" />
          <stop offset="24%" stopColor="#f4dfa0" />
          <stop offset="48%" stopColor="#b8860b" />
          <stop offset="62%" stopColor="#fff6d6" />
          <stop offset="80%" stopColor="#8a6508" />
          <stop offset="100%" stopColor="#d8b45a" />
        </linearGradient>
        <radialGradient id="waxGradient" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#9c2a48" />
          <stop offset="45%" stopColor={WINE} />
          <stop offset="100%" stopColor={WINE_DARK} />
        </radialGradient>
        <pattern id="guilloche" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="scale(1)">
          <path
            d="M0 17 C 8.5 0, 25.5 0, 34 17 C 25.5 34, 8.5 34, 0 17 Z"
            fill="none"
            stroke={GOLD}
            strokeWidth="0.6"
            opacity="0.55"
          />
          <circle cx="17" cy="17" r="3" fill="none" stroke={WINE} strokeWidth="0.5" opacity="0.4" />
        </pattern>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.1  0 0 0 0.04 0" />
        </filter>
      </defs>

      {/* paper grain, full bleed */}
      <rect x="0" y="0" width="1600" height="1131" filter="url(#grain)" />

      {/* watermark monogram */}
      <text
        x="800"
        y="700"
        textAnchor="middle"
        fontFamily="'Playfair Display', serif"
        fontWeight="800"
        fontSize="640"
        fill={WINE}
        opacity="0.045"
      >
        {initial}
      </text>

      {/* outer foil hairline */}
      <rect x="40" y="40" width="1520" height="1051" fill="none" stroke="url(#goldFoil)" strokeWidth="2.5" />

      {/* engine-turned guilloché band */}
      <rect x="54" y="54" width="1492" height="1023" fill="url(#guilloche)" opacity="0.9" />
      <rect x="54" y="54" width="1492" height="1023" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.8" />
      <rect x="86" y="86" width="1428" height="959" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.8" />

      {/* inner wine hairline, sits on parchment */}
      <rect x="86" y="86" width="1428" height="959" fill={PARCHMENT} opacity="0" />
      <rect x="96" y="96" width="1408" height="939" fill="none" stroke={WINE} strokeWidth="1.5" />

      {/* corner rosettes */}
      {[
        { x: 96, y: 96, r: 0 },
        { x: 1504, y: 96, r: 90 },
        { x: 1504, y: 1035, r: 180 },
        { x: 96, y: 1035, r: 270 },
      ].map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}>
          <path d="M0 46 C 0 18, 18 0, 46 0" fill="none" stroke="url(#goldFoil)" strokeWidth="3" />
          <path d="M0 30 C 0 12, 12 0, 30 0" fill="none" stroke={WINE} strokeWidth="1.5" />
          <circle cx="0" cy="46" r="4" fill="url(#goldFoil)" />
          <circle cx="46" cy="0" r="4" fill="url(#goldFoil)" />
          <circle cx="8" cy="8" r="10" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.8" />
          <circle cx="8" cy="8" r="4" fill={WINE} opacity="0.7" />
        </g>
      ))}

      {/* ribbon banner behind eyebrow */}
      <g>
        <polygon
          points="500,68 1100,68 1070,112 1100,156 500,156 530,112"
          fill={WINE}
          opacity="0.95"
        />
        <polygon
          points="500,68 530,112 500,156 468,112"
          fill={WINE_DARK}
        />
        <polygon
          points="1100,68 1070,112 1100,156 1132,112"
          fill={WINE_DARK}
        />
        <polygon
          points="500,68 1100,68 1070,112 1100,156 500,156 530,112"
          fill="none"
          stroke="url(#goldFoil)"
          strokeWidth="1.5"
        />
      </g>

      {/* seal, bottom center, overlapping inner frame */}
      <g transform="translate(800 1010)">
        <path d="M-20 40 L-38 118 L-14 100 L2 122 L2 60 Z" fill={WINE_DARK} />
        <path d="M20 40 L38 118 L14 100 L-2 122 L-2 60 Z" fill={WINE} />
        <g stroke="url(#goldFoil)" strokeWidth="2" fill="none" opacity="0.95">
          <path d="M0 -60 C -34 -54, -52 -32, -52 0 C -52 22, -38 36, -22 41" />
          <path d="M0 -60 C 34 -54, 52 -32, 52 0 C 52 22, 38 36, 22 41" />
        </g>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={"lf" + i}>
            <ellipse
              cx={-38 + i * 4}
              cy={-30 + i * 13}
              rx="7"
              ry="3.2"
              fill={GOLD_LIGHT}
              transform={`rotate(${-40 + i * 8} ${-38 + i * 4} ${-30 + i * 13})`}
            />
            <ellipse
              cx={38 - i * 4}
              cy={-30 + i * 13}
              rx="7"
              ry="3.2"
              fill={GOLD_LIGHT}
              transform={`rotate(${40 - i * 8} ${38 - i * 4} ${-30 + i * 13})`}
            />
          </g>
        ))}
        <circle cx="0" cy="0" r="40" fill="url(#waxGradient)" stroke="url(#goldFoil)" strokeWidth="3.5" />
        <circle cx="0" cy="0" r="32" fill="none" stroke={GOLD_LIGHT} strokeWidth="1" opacity="0.8" />
        <ellipse cx="-12" cy="-16" rx="16" ry="9" fill="#ffffff" opacity="0.18" />
        <text
          x="0"
          y="12"
          textAnchor="middle"
          fontFamily="'Cinzel', serif"
          fontSize="34"
          fill={GOLD_LIGHT}
        >
          {initial}
        </text>
      </g>
    </svg>
  );
}

const CertificateTemplate = forwardRef<HTMLDivElement, { data: CertificateData }>(
  ({ data }, ref) => {
    const initial = (data.academyName || "A").trim().charAt(0).toUpperCase();
    const nameSize = fitFontSize(data.studentName, 76, 16, 42);
    const courseSize = fitFontSize(data.courseName, 36, 30, 22);

    return (
      <div
        ref={ref}
        style={{
          width: 1600,
          height: 1131,
          position: "relative",
          background: `radial-gradient(ellipse at center, ${PARCHMENT} 0%, #F0E6CC 78%, #E6D8B4 100%)`,
          fontFamily: "'EB Garamond', serif",
          color: INK,
          overflow: "hidden",
          boxShadow: "inset 0 0 120px rgba(63,12,28,0.18)",
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&family=EB+Garamond:ital@0;1&family=Great+Vibes&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');
        `}</style>

        <OrnamentalSVG initial={initial} />

        {/* content */}

        {/* Certificate of Completion — SVG gold text (was background-clip:text) */}
        <GoldText
          text="CERTIFICATE OF COMPLETION"
          fontFamily="'Cinzel', serif"
          fontWeight={600}
          fontSize={19}
          letterSpacing={7}
          style={{ top: 88, left: 0, right: 0 }}
        />

        {/* Academy Name — SVG gold text (was background-clip:text) */}
        <GoldText
          text={data.academyName || "Academy Name"}
          fontFamily="'Playfair Display', serif"
          fontWeight={800}
          fontSize={50}
          letterSpacing={0.5}
          style={{ top: 190, left: 0, right: 0 }}
        />

        {/* divider */}
        <svg
          width="260"
          height="20"
          viewBox="0 0 260 20"
          style={{ position: "absolute", top: 262, left: "50%", transform: "translateX(-50%)" }}
        >
          <line x1="0" y1="10" x2="105" y2="10" stroke={GOLD} strokeWidth="1" />
          <line x1="155" y1="10" x2="260" y2="10" stroke={GOLD} strokeWidth="1" />
          <path d="M130 0 L140 10 L130 20 L120 10 Z" fill={WINE} />
        </svg>

        <div
          style={{
            position: "absolute",
            top: 306,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: 25,
            color: INK_MUTED,
          }}
        >
          This is to certify that
        </div>

        {/* Student Name — SVG gold text (was background-clip:text) */}
        <GoldText
          text={data.studentName || "Student Name"}
          fontFamily="'Playfair Display', serif"
          fontWeight={800}
          fontSize={nameSize}
          style={{ top: 344, left: 60, right: 60 }}
        />

        <svg
          width="360"
          height="16"
          viewBox="0 0 360 16"
          style={{ position: "absolute", top: 444, left: "50%", transform: "translateX(-50%)" }}
        >
          <path d="M0 8 C 90 -4, 270 20, 360 8" fill="none" stroke={GOLD} strokeWidth="2" />
        </svg>

        <div
          style={{
            position: "absolute",
            top: 478,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: 22,
            color: INK_MUTED,
          }}
        >
          has successfully completed the course
        </div>

        <div
          style={{
            position: "absolute",
            top: 518,
            left: 100,
            right: 100,
            textAlign: "center",
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: courseSize,
            color: WINE,
          }}
        >
          {data.courseName || "Course Name"}
        </div>

        <div
          style={{
            position: "absolute",
            top: 584,
            left: "50%",
            transform: "translateX(-50%)",
            width: 900,
            textAlign: "center",
            fontFamily: "'EB Garamond', serif",
            fontStyle: "italic",
            fontSize: 19,
            lineHeight: 1.5,
            color: INK_MUTED,
          }}
        >
          {data.description ||
            "With dedication and commitment to excellence throughout the program."}
        </div>

        {/* bottom row */}
        <div style={{ position: "absolute", bottom: 168, left: 148, width: 360 }}>
          <div
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 11,
              letterSpacing: 2,
              color: GOLD,
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            Awarded
          </div>
          <div style={{ fontFamily: "'EB Garamond', serif", fontSize: 21, color: INK }}>
            {data.completionDate || "Date"} &middot; {data.location || "Location"}
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 128, right: 148, width: 360, textAlign: "right" }}>
          <div
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 42,
              color: INK,
              marginBottom: 2,
            }}
          >
            {data.instructorName || "Instructor Name"}
          </div>
          <div style={{ height: 1, background: INK_MUTED, opacity: 0.4, marginBottom: 8 }} />
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: 1, color: WINE }}>
            {data.instructorName || "Instructor Name"}
          </div>
          <div
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 10,
              letterSpacing: 2,
              color: GOLD,
              textTransform: "uppercase",
              marginTop: 2,
            }}
          >
            Course Instructor
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 108,
            fontFamily: "'EB Garamond', serif",
            fontSize: 13,
            letterSpacing: 1,
            color: INK_MUTED,
          }}
        >
          No. {data.certificateId}
        </div>
      </div>
    );
  }
);

CertificateTemplate.displayName = "CertificateTemplate";

export default CertificateTemplate;