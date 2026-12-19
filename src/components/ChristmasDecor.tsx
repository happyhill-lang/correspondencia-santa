import React from "react";

interface DecorProps {
  className?: string;
}

/**
 * Nochebuena (Poinsettia) natural con hojas verdes muy grandes y anchas,
 * brácteas rojas aterciopeladas superpuestas y centro pequeño amarillo-verdoso.
 */
export function Poinsettia({ className = "w-10 h-10" }: DecorProps) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-leaf-green`} cx="45%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#1E5128" />
          <stop offset="65%" stopColor="#143A1C" />
          <stop offset="100%" stopColor="#0B2410" />
        </radialGradient>
        <radialGradient id={`${uid}-petal-deep`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#6E1111" />
        </radialGradient>
        <radialGradient id={`${uid}-petal-velvet`} cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#E11D48" />
          <stop offset="50%" stopColor="#C81E1E" />
          <stop offset="100%" stopColor="#881313" />
        </radialGradient>
      </defs>

      {/* Hojas verdes muy grandes y anchas en el fondo */}
      {[18, 72, 132, 192, 248, 308].map((angle) => (
        <g key={`lg-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 120 C95 102 74 78 78 48 C81 28 102 14 120 4 C138 14 159 28 162 48 C166 78 145 102 120 120 Z"
            fill={`url(#${uid}-leaf-green)`}
          />
          <path
            d="M120 116 Q119 60 120 10 M120 82 L94 64 M120 62 L98 44 M120 76 L146 58 M120 54 L142 38"
            stroke="#4ADE80"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.28"
          />
        </g>
      ))}

      {/* Brácteas rojas exteriores anchas */}
      {[0, 58, 118, 178, 238, 298].map((angle) => (
        <g key={`ro-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 120 C99 102 88 80 94 56 C98 42 110 30 120 20 C130 30 142 42 146 56 C152 80 141 102 120 120 Z"
            fill={`url(#${uid}-petal-deep)`}
          />
          <path
            d="M120 114 Q118 68 120 26 M120 84 L104 68 M120 70 L136 56"
            stroke="#7F1D1D"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>
      ))}

      {/* Brácteas rojas medias superpuestas */}
      {[28, 88, 148, 210, 270, 330].map((angle) => (
        <g key={`rm-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 120 C102 104 94 84 99 64 C103 51 112 42 120 33 C128 42 137 51 141 64 C146 84 138 104 120 120 Z"
            fill={`url(#${uid}-petal-velvet)`}
          />
          <path
            d="M120 115 Q121 75 120 39 M120 88 L107 74 M120 74 L133 62"
            stroke="#991B1B"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.4"
          />
        </g>
      ))}

      {/* Brácteas pequeñas centrales */}
      {[12, 105, 195, 285].map((angle) => (
        <g key={`ri-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 120 C110 109 107 96 112 85 C115 79 118 75 120 71 C122 75 125 79 128 85 C133 96 130 109 120 120 Z"
            fill="#DC2626"
          />
        </g>
      ))}

      {/* Centro pequeño de botones amarillo-verdoso */}
      <g>
        {[
          [120, 115],
          [124, 118],
          [123, 123],
          [118, 124],
          [116, 119],
          [120, 120],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="2.4"
            fill="#A3E635"
            stroke="#4D7C0F"
            strokeWidth="0.7"
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Reno navideño (Rodolfo) en SVG.
 */
export function Reindeer({ className = "w-14 h-14" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Astas */}
      <path
        d="M42 42C36 28 28 20 22 14M34 26L22 28M38 34L44 20"
        stroke="#78350F"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M78 42C84 28 92 20 98 14M86 26L98 28M82 34L76 20"
        stroke="#78350F"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Orejas */}
      <ellipse cx="34" cy="48" rx="10" ry="6" transform="rotate(-20 34 48)" fill="#92400E" />
      <ellipse cx="86" cy="48" rx="10" ry="6" transform="rotate(20 86 48)" fill="#92400E" />
      {/* Cabeza */}
      <ellipse cx="60" cy="64" rx="24" ry="26" fill="#A16207" />
      {/* Hocico */}
      <ellipse cx="60" cy="76" rx="16" ry="12" fill="#FDE68A" />
      {/* Ojos */}
      <circle cx="50" cy="56" r="3.5" fill="#1F2937" />
      <circle cx="70" cy="56" r="3.5" fill="#1F2937" />
      <circle cx="51" cy="55" r="1.2" fill="#FFFFFF" />
      <circle cx="71" cy="55" r="1.2" fill="#FFFFFF" />
      {/* Nariz roja */}
      <circle cx="60" cy="72" r="6" fill="#DC2626" />
      <circle cx="58" cy="70" r="1.8" fill="#FCA5A5" />
      {/* Sonrisa */}
      <path
        d="M54 81C57 84 63 84 66 81"
        stroke="#78350F"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Bufanda */}
      <path
        d="M40 88C48 94 72 94 80 88L76 98C66 102 54 102 44 98L40 88Z"
        fill="#B91C1C"
      />
    </svg>
  );
}

/**
 * Muñeco de nieve navideño en SVG.
 */
export function Snowman({ className = "w-14 h-14" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cuerpo */}
      <circle cx="60" cy="86" r="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
      {/* Cabeza */}
      <circle cx="60" cy="50" r="17" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
      {/* Sombrero */}
      <rect x="44" y="30" width="32" height="5" rx="2.5" fill="#1F2937" />
      <rect x="49" y="14" width="22" height="17" rx="2" fill="#1F2937" />
      <rect x="49" y="26" width="22" height="4" fill="#B91C1C" />
      {/* Ojos */}
      <circle cx="54" cy="46" r="2.5" fill="#1F2937" />
      <circle cx="66" cy="46" r="2.5" fill="#1F2937" />
      {/* Nariz de zanahoria */}
      <path d="M60 50L72 53L60 56Z" fill="#EA580C" />
      {/* Sonrisa */}
      <circle cx="54" cy="58" r="1.4" fill="#1F2937" />
      <circle cx="58" cy="60" r="1.4" fill="#1F2937" />
      <circle cx="62" cy="60" r="1.4" fill="#1F2937" />
      <circle cx="66" cy="58" r="1.4" fill="#1F2937" />
      {/* Bufanda */}
      <rect x="45" y="63" width="30" height="7" rx="3.5" fill="#15803D" />
      <rect x="65" y="68" width="7" height="15" rx="3" fill="#15803D" />
      {/* Botones */}
      <circle cx="60" cy="79" r="2.5" fill="#1F2937" />
      <circle cx="60" cy="89" r="2.5" fill="#1F2937" />
      <circle cx="60" cy="99" r="2.5" fill="#1F2937" />
    </svg>
  );
}

/**
 * Fondo con marcas de agua navideñas sutiles (copos, estrellas, ramas de pino, renos y muñecos).
 */
export function WatermarkBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.07]"
      aria-hidden="true"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="christmas-watermark"
            width="260"
            height="260"
            patternUnits="userSpaceOnUse"
          >
            {/* Copo de nieve */}
            <g transform="translate(30, 30)" stroke="#8B1E24" strokeWidth="2" strokeLinecap="round">
              <line x1="0" y1="-16" x2="0" y2="16" />
              <line x1="-16" y1="0" x2="16" y2="0" />
              <line x1="-11" y1="-11" x2="11" y2="11" />
              <line x1="-11" y1="11" x2="11" y2="-11" />
            </g>
            {/* Estrella navideña */}
            <path
              d="M190 35L194 46L205 46L196 53L199 64L190 57L181 64L184 53L175 46L186 46Z"
              fill="#B45309"
            />
            {/* Rama de pino */}
            <g transform="translate(70, 150)" stroke="#1E5631" strokeWidth="2" strokeLinecap="round">
              <line x1="0" y1="20" x2="0" y2="-20" />
              <line x1="0" y1="8" x2="-12" y2="-2" />
              <line x1="0" y1="8" x2="12" y2="-2" />
              <line x1="0" y1="-4" x2="-10" y2="-14" />
              <line x1="0" y1="-4" x2="10" y2="-14" />
            </g>
            {/* Silueta de muñeco de nieve */}
            <g transform="translate(195, 185)" fill="none" stroke="#8B1E24" strokeWidth="2">
              <circle cx="0" cy="14" r="14" />
              <circle cx="0" cy="-6" r="9" />
              <line x1="-8" y1="-16" x2="8" y2="-16" />
            </g>
            {/* Silueta de reno */}
            <g transform="translate(130, 85)" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round">
              <circle cx="0" cy="6" r="9" />
              <path d="M-5 -2L-10 -12M5 -2L10 -12" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#christmas-watermark)" />
      </svg>
    </div>
  );
}
