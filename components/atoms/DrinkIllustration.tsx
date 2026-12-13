import { useId } from "react";

export function DrinkIllustration({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      viewBox="0 0 340 440"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`${id}-tea`}
          x1="80"
          y1="160"
          x2="280"
          y2="390"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ebad40" />
          <stop offset=".46" stopColor="#c66c18" />
          <stop offset="1" stopColor="#9d4314" />
        </linearGradient>
        <linearGradient
          id={`${id}-glass`}
          x1="72"
          y1="200"
          x2="280"
          y2="220"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fff5d6" stopOpacity=".55" />
          <stop offset=".18" stopColor="#fff5d6" stopOpacity=".05" />
          <stop offset=".8" stopColor="#fff5d6" stopOpacity=".05" />
          <stop offset="1" stopColor="#fff5d6" stopOpacity=".4" />
        </linearGradient>
        <radialGradient id={`${id}-peach`} cx=".34" cy=".24" r=".8">
          <stop stopColor="#ffcf69" />
          <stop offset=".5" stopColor="#e99b2b" />
          <stop offset="1" stopColor="#ab5216" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <path d="M65 114 Q170 136 275 114L247 385Q170 414 93 385Z" />
        </clipPath>
      </defs>
      <ellipse
        cx="177"
        cy="407"
        rx="123"
        ry="17"
        fill="#573717"
        opacity=".14"
      />
      <path d="m202 175 28-155q3-10 12-7l4 1q8 3 5 12l-36 152" fill="#6a542f" />
      <path d="m208 174 30-152" stroke="#ab976b" strokeWidth="4" />
      <path
        d="M65 114Q170 89 275 114L247 385Q170 420 93 385Z"
        fill="#f6d99d"
        stroke="#dbbd81"
        strokeWidth="2"
      />
      <g clipPath={`url(#${id}-clip)`}>
        <path
          d="M66 157Q170 132 274 157L248 391Q170 418 92 391Z"
          fill={`url(#${id}-tea)`}
        />
        <ellipse cx="170" cy="157" rx="105" ry="24" fill="#f0b84f" />
        <ellipse
          cx="170"
          cy="160"
          rx="95"
          ry="16"
          fill="#bd731e"
          opacity=".5"
        />
        <g fill="#f9d49b" stroke="#c7914e" strokeWidth=".8">
          {Array.from({ length: 90 }, (_, i) => {
            const x = 85 + ((i * 37) % 168);
            const y = 323 + ((i * 19) % 78);
            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx="7"
                ry="4"
                transform={`rotate(${(i * 43) % 160} ${x} ${y})`}
              />
            );
          })}
        </g>
        <path
          d="M124 199c-34 2-47 34-34 65 11 28 31 35 55 28 29 10 53-9 57-36 5-32-27-65-54-56-8-4-15-4-24-1Z"
          fill={`url(#${id}-peach)`}
        />
        <path
          d="M140 204c-10 27-5 50 6 78M114 216c-12 12-15 30-10 42"
          stroke="#b7661d"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".5"
        />
        <path
          d="M192 256c-22-9-44 10-43 33 1 22 17 37 35 34 23 10 42-2 47-21 6-23-14-47-31-44Z"
          fill={`url(#${id}-peach)`}
        />
        <path
          d="M194 263c-10 14-12 31-8 49"
          stroke="#a95b19"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".6"
        />
        <g
          fill="#fff3cd"
          fillOpacity=".32"
          stroke="#fff4dc"
          strokeOpacity=".45"
          strokeWidth="2"
        >
          <rect
            x="92"
            y="148"
            width="39"
            height="34"
            rx="9"
            transform="rotate(-16 92 148)"
          />
          <rect
            x="178"
            y="139"
            width="43"
            height="34"
            rx="8"
            transform="rotate(12 178 139)"
          />
          <rect
            x="221"
            y="178"
            width="33"
            height="31"
            rx="7"
            transform="rotate(16 221 178)"
          />
        </g>
        <path
          d="M65 114 Q170 136 275 114L247 385Q170 414 93 385Z"
          fill={`url(#${id}-glass)`}
        />
        <path
          d="m83 155 23 220M253 152l-22 226"
          stroke="#fff8e3"
          strokeWidth="5"
          strokeLinecap="round"
          opacity=".47"
        />
      </g>
      <ellipse
        cx="170"
        cy="114"
        rx="105"
        ry="22"
        stroke="#fff1cf"
        strokeWidth="6"
      />
      <ellipse
        cx="170"
        cy="114"
        rx="102"
        ry="18"
        stroke="#c69d59"
        strokeWidth="1.5"
      />
      <path
        d="M75 124 101 381q68 28 138 0l27-256"
        stroke="#fff9e7"
        strokeWidth="2"
        opacity=".7"
      />
      <g fill="#fff9e8" opacity=".65">
        <ellipse cx="90" cy="229" rx="3" ry="5" />
        <ellipse cx="247" cy="244" rx="3" ry="5" />
        <ellipse cx="236" cy="285" rx="2" ry="4" />
      </g>
    </svg>
  );
}
