"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { branches } from "@/data/site";
import {
  INDIA_CITY_POINTS,
  INDIA_OUTLINE_PATH,
  INDIA_VIEWBOX_HEIGHT,
  INDIA_VIEWBOX_WIDTH,
} from "@/data/indiaMapPaths";

function getCitySearchUrl(city: string, state: string): string {
  const query = encodeURIComponent(`${city}, ${state}, India`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export default function BranchesSectionClient() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleDesktopHover = useCallback((index: number) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 899px)").matches
    ) {
      return;
    }
    setActiveIndex(index);
  }, []);

  const activeBranch = branches[activeIndex] ?? branches[0];

  return (
    <section
      className="brn"
      id="branches"
      aria-labelledby="brn-title"
    >
      {/* Architectural ambient lighting layers */}
      <div className="brn__bg" aria-hidden="true">
        <div className="brn__glow" />
        <div className="brn__streaks" />
        <div className="brn__dots" />
      </div>

      <div className="container brn__container">
        {/* Full-Width Introductory Header */}
        <header className="brn__header">
          <p className="brn__eyebrow">
            <span className="brn__eyebrow-line" aria-hidden="true" />
            OUR BRANCH NETWORK&nbsp;/&nbsp;05 LOCATIONS
          </p>

          <h2 className="brn__heading" id="brn-title">
            One connected network.
            <br />
            One consistent{" "}
            <em className="brn__heading-em">standard of care.</em>
          </h2>

          <p className="brn__sub">
            With offices across five Indian locations, we bring a consistent
            approach to accounting, taxation, assurance and business advisory,
            wherever your business needs us.
          </p>
        </header>

        {/* Two-Column Main Composition: India Map (Left) + Directory (Right) */}
        <div className="brn__grid">
          {/* Left Panel: Interactive India Network Map */}
          <div className="brn__map-card">
            <div className="brn__panel-head">
              <span className="brn__panel-label">OUR INDIA NETWORK</span>
              <span className="brn__panel-meta brn__panel-meta--desktop">
                01 &mdash; 05
              </span>
              <span className="brn__panel-meta brn__panel-meta--mobile">
                05 LOCATIONS
              </span>
            </div>

            <div className="brn__map-stage">
              <svg
                className="brn__svg"
                viewBox={`0 0 ${INDIA_VIEWBOX_WIDTH} ${INDIA_VIEWBOX_HEIGHT}`}
                role="img"
                aria-label={`Geographic map of India showing five branch city locations. Currently highlighted: ${activeBranch.city}, ${activeBranch.state}.`}
              >
                <defs>
                  <radialGradient id="brnMapAura" cx="48%" cy="49%" r="48%">
                    <stop offset="0%" stopColor="rgba(214, 166, 75, 0.22)" />
                    <stop offset="52%" stopColor="rgba(214, 166, 75, 0.06)" />
                    <stop offset="100%" stopColor="rgba(16, 27, 43, 0)" />
                  </radialGradient>

                  <linearGradient
                    id="brnIndiaFill"
                    x1="15%"
                    y1="5%"
                    x2="85%"
                    y2="95%"
                  >
                    <stop offset="0%" stopColor="#162842" />
                    <stop offset="55%" stopColor="#112036" />
                    <stop offset="100%" stopColor="#0C1728" />
                  </linearGradient>

                  <linearGradient
                    id="brnMapStroke"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F0C36A" />
                    <stop offset="52%" stopColor="#D6A64B" />
                    <stop offset="100%" stopColor="#B98732" />
                  </linearGradient>

                  <linearGradient
                    id="brnPinBody"
                    x1="20%"
                    y1="0%"
                    x2="80%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FFF0C4" />
                    <stop offset="45%" stopColor="#F0C36A" />
                    <stop offset="100%" stopColor="#B98732" />
                  </linearGradient>

                  <radialGradient id="brnPinHalo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(240, 195, 106, 0.45)" />
                    <stop offset="55%" stopColor="rgba(214, 166, 75, 0.14)" />
                    <stop offset="100%" stopColor="rgba(214, 166, 75, 0)" />
                  </radialGradient>

                  <filter
                    id="brnOutlineGlow"
                    x="-12%"
                    y="-12%"
                    width="124%"
                    height="124%"
                  >
                    <feGaussianBlur stdDeviation="3.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  <clipPath id="brnIndiaClip">
                    <path d={INDIA_OUTLINE_PATH} fillRule="evenodd" />
                  </clipPath>

                  <pattern
                    id="brnDotMatrix"
                    width="10"
                    height="10"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle
                      cx="2"
                      cy="2"
                      r="0.7"
                      fill="rgba(214, 166, 75, 0.22)"
                    />
                  </pattern>
                </defs>

                {/* Faint cartographic dot texture patches outside/around India */}
                <ellipse
                  cx="355"
                  cy="145"
                  rx="82"
                  ry="65"
                  fill="url(#brnDotMatrix)"
                  opacity="0.48"
                />
                <ellipse
                  cx="92"
                  cy="360"
                  rx="68"
                  ry="62"
                  fill="url(#brnDotMatrix)"
                  opacity="0.42"
                />

                {/* Soft gold radial glow behind India */}
                <ellipse
                  cx="228"
                  cy="265"
                  rx="178"
                  ry="198"
                  fill="url(#brnMapAura)"
                />

                {/* India interior fill + subtle clipped cartographic latitude arcs */}
                <g clipPath="url(#brnIndiaClip)">
                  <path
                    d={INDIA_OUTLINE_PATH}
                    fill="url(#brnIndiaFill)"
                    fillRule="evenodd"
                  />
                  <g
                    fill="none"
                    stroke="rgba(214, 166, 75, 0.085)"
                    strokeWidth="0.75"
                  >
                    <path d="M40,145 Q235,175 430,138" />
                    <path d="M40,225 Q235,255 430,218" />
                    <path d="M40,305 Q235,335 430,298" />
                    <path d="M40,385 Q235,415 430,378" />
                    <path d="M165,35 Q158,270 185,500" />
                    <path d="M250,35 Q245,270 232,500" />
                    <path d="M335,35 Q330,270 295,500" />
                  </g>
                </g>

                {/* India luminous perimeter glow + sharp gold border */}
                <path
                  className="brn__india-glow"
                  d={INDIA_OUTLINE_PATH}
                  fill="none"
                  fillRule="evenodd"
                  stroke="rgba(214, 166, 75, 0.5)"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  filter="url(#brnOutlineGlow)"
                />
                <path
                  className="brn__india-outline"
                  d={INDIA_OUTLINE_PATH}
                  fill="none"
                  fillRule="evenodd"
                  stroke="url(#brnMapStroke)"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* 5 Geographic City Pin Markers */}
                {branches.map((branch, index) => {
                  const key = branch.city.toLowerCase().trim();
                  const point = INDIA_CITY_POINTS[key];
                  if (!point) return null;

                  const active = activeIndex === index;

                  return (
                    <g
                      key={branch.city}
                      className={`brn-pin ${active ? "is-active" : ""}`}
                      transform={`translate(${point.x}, ${point.y})`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${branch.city}, ${branch.state} on the map`}
                      aria-pressed={active}
                      onMouseEnter={() => handleDesktopHover(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => setActiveIndex(index)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setActiveIndex(index);
                        }
                      }}
                    >
                      {/* Invisible enlarged touch/click target for comfortable selection */}
                      <circle cx="0" cy="-10" r="22" fill="transparent" />

                      {/* Subtle pulse ring for active marker only */}
                      {active && (
                        <circle
                          className="brn-pin__pulse"
                          cx="0"
                          cy="-14"
                          r="13"
                        />
                      )}

                      {/* Soft gold halo */}
                      <circle
                        className="brn-pin__halo"
                        cx="0"
                        cy="-14"
                        r={active ? 19 : 14}
                        fill="url(#brnPinHalo)"
                      />

                      {/* Teardrop gold pin */}
                      <g className="brn-pin__shape">
                        <path
                          className="brn-pin__drop"
                          d="M0,0 C-4.8,-5.8 -8.2,-10.2 -8.2,-14.6 A8.2,8.2 0 1,1 8.2,-14.6 C8.2,-10.2 4.8,-5.8 0,0 Z"
                          fill="url(#brnPinBody)"
                        />
                        <circle
                          className="brn-pin__core"
                          cx="0"
                          cy="-14.6"
                          r="2.7"
                        />
                      </g>

                      {/* Dark translucent city-label chip */}
                      <g className="brn-pin__label">
                        <rect
                          x={point.labelDx}
                          y={point.labelDy}
                          width={point.pillWidth}
                          height="21"
                          rx="10.5"
                        />
                        <text
                          x={point.labelDx + point.pillWidth / 2}
                          y={point.labelDy + 14}
                          textAnchor="middle"
                        >
                          {branch.city}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right Panel: Interactive Branch Directory */}
          <div className="brn__locations-card">
            <div className="brn__panel-head brn__panel-head--locations">
              <span className="brn__panel-label">OUR LOCATIONS</span>
              <span className="brn__panel-meta">SELECT A LOCATION</span>
            </div>

            <ol className="brn__list" aria-label="Branch locations directory">
              {branches.map((branch, index) => {
                const active = activeIndex === index;
                const cityMapsUrl = getCitySearchUrl(branch.city, branch.state);

                return (
                  <li
                    key={branch.city}
                    className={`brn__item ${active ? "is-active" : ""}`}
                    onMouseEnter={() => handleDesktopHover(index)}
                  >
                    <button
                      type="button"
                      className="brn__row-trigger"
                      onClick={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      aria-pressed={active}
                    >
                      <span className="brn__num">0{index + 1}</span>
                      <span className="brn__divider" aria-hidden="true" />
                      <span className="brn__place">
                        <strong>{branch.state}</strong>
                        <small>{branch.city}</small>
                      </span>
                      <span className="brn__pin-icon" aria-hidden="true">
                        <MapPin size={17} strokeWidth={1.65} />
                      </span>
                    </button>

                    <a
                      href={cityMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brn__map-link"
                      aria-label={`Open city-level location search for ${branch.city}, ${branch.state} on Google Maps (opens in new tab)`}
                      title={`City-level search for ${branch.city}, ${branch.state} on Google Maps`}
                      onFocus={() => setActiveIndex(index)}
                    >
                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Bottom Signature Strip */}
        <footer className="brn__footer">
          <div className="brn__count-group">
            <strong className="brn__count-num">05</strong>
            <span className="brn__count-label">
              LOCATIONS <br className="brn__count-br" />
              ACROSS INDIA
            </span>
          </div>

          <span className="brn__footer-rule" aria-hidden="true" />

          <p className="brn__tagline">
            Connected by clarity.{" "}
            <br className="brn__tagline-br" />
            Guided by professional care.
          </p>
        </footer>
      </div>
    </section>
  );
}
