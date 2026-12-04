export function AstralPipesLogo() {
  return (
    <svg
      viewBox="0 0 360 115"
      className="w-full max-w-[235px] sm:max-w-[250px] h-auto"
      role="img"
      aria-label="Astral Pipes"
    >
      <defs>
        <linearGradient id="astral-bevel-light" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff8f0" />
          <stop offset="50%" stopColor="#e7c6a5" />
          <stop offset="100%" stopColor="#b98b63" />
        </linearGradient>
        <linearGradient id="astral-bevel-dark" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9c704c" />
          <stop offset="60%" stopColor="#d8b38f" />
          <stop offset="100%" stopColor="#fff3e6" />
        </linearGradient>
      </defs>

      <g transform="translate(8, 18)">
        <polygon
          points="45,4 6,74 18,74 45,24"
          fill="url(#astral-bevel-light)"
          stroke="#9e7451"
          strokeWidth="0.8"
        />
        <polygon
          points="6,74 84,74 78,63 22,63"
          fill="url(#astral-bevel-dark)"
          stroke="#9e7451"
          strokeWidth="0.8"
        />
        <polygon
          points="45,4 84,74 72,74 45,24"
          fill="url(#astral-bevel-light)"
          stroke="#9e7451"
          strokeWidth="0.8"
        />
        <polygon points="45,24 22,63 32,63 45,38" fill="#c49872" opacity="0.9" />
        <polygon points="45,24 68,63 58,63 45,38" fill="#f2d6ba" opacity="0.95" />
        <polygon points="32,63 58,63 54,55 36,55" fill="#ad805b" opacity="0.85" />
      </g>

      <text
        x="315"
        y="30"
        fill="#0055A5"
        fontSize="12"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        ®
      </text>

      <text
        x="104"
        y="62"
        fill="#0055A5"
        fontSize="43"
        fontWeight="900"
        letterSpacing="-1.2"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
      >
        ASTRAL
      </text>

      <text
        x="110"
        y="93"
        fill="#0055A5"
        fontSize="27"
        fontWeight="800"
        fontStyle="italic"
        letterSpacing="1.2"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        PIPES
      </text>
    </svg>
  );
}

export function JasperLogo() {
  return (
    <svg
      viewBox="0 0 260 175"
      className="w-full max-w-[185px] sm:max-w-[200px] h-auto"
      role="img"
      aria-label="Jasper Built for Generations"
    >
      <g transform="translate(80, 6)">
        <polygon points="50,2 42,18 58,18" fill="#E31E24" />
        <polygon points="39,23 50,23 47,31 35,31" fill="#E31E24" />
        <polygon points="32,37 46,37 44,46 28,46" fill="#E31E24" />
        <polygon points="25,52 43,52 41,61 20,61" fill="#E31E24" />
        <polygon points="18,67 41,67 39,77 12,77" fill="#E31E24" />

        <polygon points="53,23 61,23 65,31 53,31" fill="#171C4A" />
        <polygon points="53,37 68,37 73,46 53,46" fill="#171C4A" />
        <polygon points="53,52 76,52 81,61 53,61" fill="#171C4A" />
        <polygon points="53,67 84,67 90,77 53,77" fill="#171C4A" />

        <path
          d="M 52 14 L 58 14 L 55 54 C 54 63 48 68 41 68 C 36 68 33 65 33 60 L 40 59 C 40 61 42 62 43 62 C 46 62 48 59 48 54 L 52 14 Z"
          fill="#33B5E5"
        />

        <polygon points="10,82 50,82 50,92" fill="#E31E24" />
        <polygon points="50,82 90,82 50,92" fill="#33B5E5" />
      </g>

      <text
        x="128"
        y="132"
        textAnchor="middle"
        fill="#171C4A"
        fontSize="30"
        fontWeight="700"
        letterSpacing="4.5"
        fontFamily="Georgia, Times New Roman, serif"
      >
        JASPER
      </text>

      <text
        x="224"
        y="112"
        fill="#171C4A"
        fontSize="11"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        ®
      </text>

      <line x1="28" y1="142" x2="230" y2="142" stroke="#33B5E5" strokeWidth="2" />

      <text
        x="129"
        y="160"
        textAnchor="middle"
        fill="#272C57"
        fontSize="11.5"
        fontWeight="600"
        letterSpacing="1.6"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        BUILT FOR GENERATIONS
      </text>
    </svg>
  );
}

export function AOSmithLogo() {
  return (
    <svg
      viewBox="0 0 340 110"
      className="w-full max-w-[235px] sm:max-w-[250px] h-auto"
      role="img"
      aria-label="AO Smith"
    >
      <defs>
        <clipPath id="ao-circle-clip">
          <circle cx="58" cy="55" r="40" />
        </clipPath>
      </defs>

      {/* Deep Green Circle */}
      <circle cx="58" cy="55" r="40" fill="#006A38" />

      {/* White AO clipped seamlessly inside green circle */}
      <g clipPath="url(#ao-circle-clip)">
        <text
          x="16"
          y="74"
          fill="#FFFFFF"
          fontSize="50"
          fontWeight="600"
          letterSpacing="-3"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          AO
        </text>
      </g>

      {/* Dark Charcoal Smith Wordmark */}
      <text
        x="104"
        y="74"
        fill="#1E1E1C"
        fontSize="52"
        fontWeight="700"
        letterSpacing="-1.4"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        Smith
      </text>

      <text
        x="252"
        y="73"
        fill="#1E1E1C"
        fontSize="12"
        fontWeight="600"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        ®
      </text>
    </svg>
  );
}

export function GrundfosLogo() {
  return (
    <svg
      viewBox="0 0 380 90"
      className="w-full max-w-[255px] sm:max-w-[270px] h-auto"
      role="img"
      aria-label="Grundfos"
    >
      <text
        x="6"
        y="58"
        fill="#004B87"
        fontSize="31"
        fontWeight="900"
        letterSpacing="2.2"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
        transform="scale(1.18, 0.88)"
      >
        GRUNDFOS
      </text>

      <text
        x="284"
        y="38"
        fill="#004B87"
        fontSize="11"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        ®
      </text>

      {/* Grundfos Emblem */}
      <g transform="translate(300, 12)">
        <path
          d="M 14 58 L 36 36 L 20 20 C 12 12 2 14 2 24 C 2 35 12 45 24 58 Z"
          fill="#004B87"
          opacity="0.95"
        />
        <polygon points="10,58 58,8 58,20 22,58" fill="#004B87" />
        <path
          d="M 41 39 L 58 58 L 46 58 L 35 45 Z"
          fill="#004B87"
        />
      </g>
    </svg>
  );
}

export function SystemKanThermLogo() {
  return (
    <svg
      viewBox="0 0 360 120"
      className="w-full max-w-[245px] sm:max-w-[260px] h-auto"
      role="img"
      aria-label="System KAN-therm"
    >
      {/* KAN Arch Emblem */}
      <g transform="translate(10, 12)" fill="#134E86">
        <path d="M 12 48 C 12 18 32 4 50 4 C 68 4 88 18 88 48 L 78 48 C 76 26 62 14 50 14 C 38 14 24 26 22 48 Z" />
        <path d="M 10 66 C 12 84 26 96 50 96 C 74 96 88 84 90 66 L 80 66 C 78 78 68 86 50 86 C 32 86 22 78 20 66 Z" />
        <text
          x="50"
          y="64"
          textAnchor="middle"
          fontSize="27"
          fontWeight="900"
          letterSpacing="1"
          fontFamily="Arial Black, Arial, Helvetica, sans-serif"
        >
          KAN
        </text>
      </g>

      {/* SYSTEM Light Uppercase */}
      <text
        x="118"
        y="49"
        fill="#134E86"
        fontSize="27"
        fontWeight="300"
        letterSpacing="2.4"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        SYSTEM
      </text>

      {/* KAN-therm Bold */}
      <text
        x="118"
        y="83"
        fill="#134E86"
        fontSize="27"
        fontWeight="900"
        letterSpacing="-0.4"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
      >
        KAN-therm
      </text>
    </svg>
  );
}

export function AquiniLogo() {
  return (
    <svg
      viewBox="0 0 320 135"
      className="w-full max-w-[225px] sm:max-w-[240px] h-auto"
      role="img"
      aria-label="Aquini European Excellence"
    >
      {/* Dual-tone Fin Emblem */}
      <g transform="translate(110, 10)">
        <path
          d="M 10 10 C 38 16 64 28 96 42 C 66 31 38 26 16 25 Z"
          fill="#A7A7A4"
        />
        <path
          d="M 18 28 C 44 28 70 36 102 48 C 66 42 36 42 8 56 C 18 44 20 35 18 28 Z"
          fill="#1D1D1B"
        />
      </g>

      {/* AQUINI Wide Display Wordmark */}
      <text
        x="160"
        y="94"
        textAnchor="middle"
        fill="#1D1D1B"
        fontSize="36"
        fontWeight="400"
        letterSpacing="14"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        AQUINI
      </text>

      {/* EUROPEAN EXCELLENCE Subtitle */}
      <text
        x="160"
        y="118"
        textAnchor="middle"
        fill="#333333"
        fontSize="11.5"
        fontWeight="400"
        letterSpacing="3.4"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        EUROPEAN EXCELLENCE
      </text>
    </svg>
  );
}

export function CromptonLogo() {
  return (
    <svg
      viewBox="0 0 310 90"
      className="w-full max-w-[225px] sm:max-w-[240px] h-auto"
      role="img"
      aria-label="Crompton"
    >
      <text
        x="14"
        y="61"
        fill="#114480"
        fontSize="48"
        fontWeight="800"
        letterSpacing="-1.4"
        fontFamily="var(--font-inter), Arial, Helvetica, sans-serif"
      >
        Crompton
      </text>
    </svg>
  );
}

export function KingPureLogo() {
  return (
    <svg
      viewBox="0 0 360 120"
      className="w-full max-w-[235px] sm:max-w-[250px] h-auto"
      role="img"
      aria-label="King Pure"
    >
      {/* Crown above K */}
      <path
        d="M 54 24 L 60 12 L 69 20 L 76 10 L 83 20 L 92 12 L 98 24 Z"
        fill="#E56A20"
      />
      {/* KING purple stylized wordmark */}
      <text
        x="16"
        y="66"
        fill="#39175D"
        fontSize="44"
        fontWeight="900"
        letterSpacing="-1"
        fontFamily="Georgia, Times New Roman, serif"
      >
        KING
      </text>
      {/* Pure green wordmark */}
      <text
        x="150"
        y="62"
        fill="#188C43"
        fontSize="36"
        fontWeight="800"
        letterSpacing="-0.5"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        Pure
      </text>
      <text
        x="168"
        y="78"
        fill="#1E1E1E"
        fontSize="11"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        King of Purity
      </text>
      {/* Blue droplet on right */}
      <path
        d="M 312 36 C 325 56 332 68 332 78 A 20 20 0 1 1 292 78 C 292 68 299 56 312 36 Z"
        fill="#1E88E5"
      />
      <path
        d="M 304 68 C 301 74 301 80 305 86"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Bottom fine tagline */}
      <text
        x="156"
        y="98"
        textAnchor="middle"
        fill="#39175D"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.5"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        STAINLESS STEEL INSULATED / NON-INSULATED WATER TANKS
      </text>
    </svg>
  );
}

export function HindwareLogo() {
  return (
    <svg
      viewBox="0 0 340 115"
      className="w-full max-w-[235px] sm:max-w-[250px] h-auto"
      role="img"
      aria-label="Hindware Home Innovation Limited"
    >
      <text
        x="170"
        y="60"
        textAnchor="middle"
        fill="#1A1A1A"
        fontSize="52"
        fontWeight="500"
        letterSpacing="-2.4"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        hindware
      </text>
      <line x1="34" y1="73" x2="306" y2="73" stroke="#CCCCCC" strokeWidth="1.2" />
      <text
        x="170"
        y="95"
        textAnchor="middle"
        fill="#333333"
        fontSize="17"
        fontWeight="400"
        letterSpacing="0.4"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        home innovation limited
      </text>
    </svg>
  );
}

export function AtamLogo() {
  return (
    <svg
      viewBox="0 0 360 120"
      className="w-full max-w-[240px] sm:max-w-[255px] h-auto"
      role="img"
      aria-label="Atam Valves, Fittings and Boiler Mountings"
    >
      {/* Left grey emblem badge */}
      <rect x="22" y="18" width="76" height="60" rx="8" fill="#E3E6EA" />
      <circle cx="60" cy="48" r="21" fill="#0B5FA5" />
      <path
        d="M 46 42 C 54 32 68 32 74 42 C 66 39 54 41 46 52 Z"
        fill="#82C4F8"
      />
      {/* Right navy rectangle ATAM */}
      <rect x="104" y="18" width="234" height="60" fill="#135A9E" />
      <text
        x="221"
        y="61"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="38"
        fontWeight="700"
        letterSpacing="3.5"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        ATAM
      </text>
      {/* Subtitle */}
      <text
        x="180"
        y="100"
        textAnchor="middle"
        fill="#4A4A4A"
        fontSize="14.5"
        fontWeight="500"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        Valves, Fittings &amp; Boiler Mountings
      </text>
    </svg>
  );
}

export function HavellsLogo() {
  return (
    <svg
      viewBox="0 0 320 135"
      className="w-full max-w-[215px] sm:max-w-[230px] h-auto"
      role="img"
      aria-label="Havells"
    >
      {/* Iconic Red H-wing mark */}
      <g transform="translate(105, 10)" fill="#E31E24">
        <path d="M 10 8 C 28 2 44 12 44 28 L 44 58 C 44 74 28 84 10 78 C 4 62 4 24 10 8 Z" />
        <path d="M 100 8 C 82 2 66 12 66 28 L 66 58 C 66 74 82 84 100 78 C 106 62 106 24 100 8 Z" />
        <rect x="34" y="34" width="42" height="18" />
        <circle cx="55" cy="43" r="10" fill="#FFFFFF" />
      </g>
      {/* HAVELLS bold wordmark */}
      <text
        x="160"
        y="120"
        textAnchor="middle"
        fill="#E31E24"
        fontSize="37"
        fontWeight="900"
        letterSpacing="1.5"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
      >
        HAVELLS
      </text>
    </svg>
  );
}

export function PolycabLogo() {
  return (
    <svg
      viewBox="0 0 360 115"
      className="w-full max-w-[240px] sm:max-w-[255px] h-auto"
      role="img"
      aria-label="Polycab Ideas Connected"
    >
      <text
        x="26"
        y="62"
        fill="#E3261F"
        fontSize="44"
        fontWeight="800"
        letterSpacing="1.5"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        P
      </text>
      {/* Multi-color segmented O */}
      <g transform="translate(86, 44)">
        <path d="M 0 -17 A 17 17 0 0 1 17 0 L 9 0 A 9 9 0 0 0 0 -9 Z" fill="#F2921D" />
        <path d="M 17 0 A 17 17 0 0 1 0 17 L 0 9 A 9 9 0 0 0 9 0 Z" fill="#189AD6" />
        <path d="M 0 17 A 17 17 0 0 1 -17 0 L -9 0 A 9 9 0 0 0 0 9 Z" fill="#6EBE44" />
        <path d="M -17 0 A 17 17 0 0 1 0 -17 L 0 -9 A 9 9 0 0 0 -9 0 Z" fill="#E3261F" />
      </g>
      <text
        x="114"
        y="62"
        fill="#E3261F"
        fontSize="44"
        fontWeight="800"
        letterSpacing="1.5"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        LYCAB
      </text>
      <text
        x="28"
        y="90"
        fill="#6E6E6E"
        fontSize="16.5"
        fontWeight="500"
        letterSpacing="1"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        IDEAS. CONNECTED.
      </text>
    </svg>
  );
}
