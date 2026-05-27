export const GoogleIcon = ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 48 48" className={className}>
        <circle cx="24" cy="24" r="22" fill="#4285F4" />
        <text x="50%" y="55%" textAnchor="middle" fontSize="18" fill="white" fontWeight="bold">G</text>
    </svg>
);

export const AdobeIcon = ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 48 48" className={className}>
        <rect width="48" height="48" rx="10" fill="#FF0000" />

        {/* Stylized "A" shape */}
        <path
            d="M24 10L12 38h6l2.5-6h7l2.5 6h6L24 10zm0 7l3.5 9h-7L24 17z"
            fill="white"
        />
    </svg>
);

export const NetflixIcon = ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 48 48" className={className}>
        <rect width="48" height="48" rx="10" fill="#111111" />

        {/* Left stroke */}
        <path
            d="M16 12V36"
            stroke="#E50914"
            strokeWidth="4"
            strokeLinecap="round"
        />

        {/* Right stroke */}
        <path
            d="M32 12V36"
            stroke="#E50914"
            strokeWidth="4"
            strokeLinecap="round"
        />

        {/* Middle diagonal (Netflix N style fold) */}
        <path
            d="M16 12L32 36"
            stroke="#E50914"
            strokeWidth="4"
            strokeLinecap="round"
        />
    </svg>
);

export const AmazonIcon = ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 48 48" className={className}>

        {/* white background */}
        <rect width="48" height="48" rx="10" fill="white" />

        {/* small black A (reduced size + moved up) */}
        <path
            d="M24 12L16 32h4l1.5-4h5l1.5 4h4L24 12zm0 6l2.5 7h-5L24 18z"
            fill="#111111"
        />

        {/* clear yellow smile (fully visible) */}
        <path
            d="M16 34c4 3 12 3 16 0"
            stroke="#F7C948"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
        />

        {/* arrow tip */}
        <path
            d="M30 33l3 1.5-3 1.5"
            stroke="#F7C948"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
        />
    </svg>
);

export const SpotifyIcon = ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 48 48" className={className}>

        {/* green circle background */}
        <circle cx="24" cy="24" r="22" fill="#1DB954" />

        {/* wave lines (Spotify-style) */}
        <path
            d="M14 20c6-2 14-2 20 1"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
        />

        <path
            d="M15 25c5-1.5 12-1.5 18 1"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
        />

        <path
            d="M16 30c4-1 9-1 14 1"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
        />

    </svg>
);

export const MetaIcon = ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 48 48" className={className}>

        {/* background */}
        <rect width="48" height="48" rx="10" fill="#0866FF" />

        {/* perfect infinity (balanced left + right loops) */}
        <path
            d="
        M12 24
        C12 14, 20 14, 24 24
        C28 34, 36 34, 36 24
        C36 14, 28 14, 24 24
        C20 34, 12 34, 12 24
      "
            stroke="#FFFFFF"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
        />

    </svg>
);

export const MicrosoftIcon = ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 48 48" className={className}>

        {/* background */}
        <rect width="48" height="48" rx="10" fill="white" />

        {/* top-left */}
        <rect x="10" y="10" width="12" height="12" fill="#F25022" />

        {/* top-right */}
        <rect x="26" y="10" width="12" height="12" fill="#7FBA00" />

        {/* bottom-left */}
        <rect x="10" y="26" width="12" height="12" fill="#00A4EF" />

        {/* bottom-right */}
        <rect x="26" y="26" width="12" height="12" fill="#FFB900" />

    </svg>
);

export const IBMIcon = ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 48 48" className={className}>

        {/* background */}
        <rect width="48" height="48" rx="10" fill="white" />

        {/* IBM stripes */}

        {/* I (clean + aligned) */}
        <rect x="10" y="14" width="4" height="20" fill="#1F70C1" />
        <rect x="15" y="14" width="2" height="20" fill="#1F70C1" />

        {/* B (center balanced block) */}
        <rect x="21" y="14" width="3" height="20" fill="#1F70C1" />
        <rect x="24" y="14" width="7" height="3" fill="#1F70C1" />
        <rect x="24" y="21" width="7" height="3" fill="#1F70C1" />
        <rect x="24" y="28" width="7" height="3" fill="#1F70C1" />

        {/* M (clean symmetrical) */}
        <rect x="33" y="14" width="3" height="20" fill="#1F70C1" />
        <rect x="36" y="14" width="3" height="20" fill="#1F70C1" />
        <rect x="30" y="14" width="3" height="20" fill="#1F70C1" />

    </svg>
);

export const TeslaIcon = ({ className = "w-6 h-6" }) => (
    <svg
        viewBox="0 0 24 24"
        className={className}
        fill="red"
        aria-label="Tesla"
    >
        <path d="M12 5.362l2.475-3.026s4.245.09 8.471 2.054c-1.082 1.636-3.231 2.438-3.231 2.438-.146-1.439-1.154-1.79-4.354-1.79L12 24 8.619 5.034c-3.18 0-4.188.354-4.335 1.792 0 0-2.146-.795-3.229-2.43C5.28 2.431 9.525 2.34 9.525 2.34L12 5.362z" />
    </svg>
);

export const OpenAIIcon = ({ className = "w-6 h-6" }) => (
    <svg
        viewBox="0 0 256 256"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        fill="none"
    >
        {/* Background */}
        <rect width="256" height="256" rx="56" fill="#111111" />

        {/* OpenAI knot */}
        <g
            fill="none"
            stroke="#ffffff"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M128 52c18 0 34 10 43 25l21 12c16 9 26 26 26 45s-10 36-26 45l-21 12c-9 15-25 25-43 25s-34-10-43-25l-21-12c-16-9-26-26-26-45s10-36 26-45l21-12c9-15 25-25 43-25z" opacity="0.18" />

            <path d="M128 72
               c14 0 26 7 33 18
               l16 9
               c12 7 19 19 19 33
               s-7 26-19 33
               l-16 9
               c-7 11-19 18-33 18
               s-26-7-33-18
               l-16-9
               c-12-7-19-19-19-33
               s7-26 19-33
               l16-9
               c7-11 19-18 33-18z" />

            <path d="M128 88
               l30 18
               v36
               l-30 18
               l-30-18
               v-36
               z" />

            <path d="M98 106l60 36" />
            <path d="M158 106l-60 36" />
        </g>
    </svg>
);
export const CanvaIcon = ({ className = "w-6 h-6" }) => (
    <svg
        viewBox="0 0 256 256"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        fill="none"
    >
        <defs>
            <linearGradient id="canvaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00C4CC" />
                <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
        </defs>

        {/* Background */}
        <rect width="256" height="256" rx="56" fill="url(#canvaGradient)" />

        {/* Canva-style script C */}
        <path
            d="M170 78
         C155 62 132 58 112 66
         C86 76 68 102 68 130
         C68 162 90 188 122 188
         C145 188 164 176 176 158
         L156 144
         C148 156 136 164 122 164
         C104 164 90 150 90 130
         C90 112 102 96 118 90
         C132 84 146 88 156 100
         C162 108 164 118 162 130
         C160 142 154 150 146 150
         C140 150 136 146 136 138
         V104
         H116
         V142
         C116 158 128 170 144 170
         C164 170 180 154 184 134
         C188 112 184 92 170 78Z"
            fill="#ffffff"
        />
    </svg>
);

export const OracleIcon = ({ className = "w-6 h-6" }) => (
    <svg
        viewBox="0 0 256 256"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        fill="none"
    >
        <defs>
            <linearGradient id="oracleRed" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F80000" />
                <stop offset="100%" stopColor="#C00000" />
            </linearGradient>
        </defs>

        {/* Background */}
        <rect width="256" height="256" rx="32" fill="#ffffff" />

        {/* Oracle ring */}
        <g transform="translate(28 88)">
            <rect
                x="0"
                y="0"
                width="200"
                height="80"
                rx="40"
                fill="none"
                stroke="url(#oracleRed)"
                strokeWidth="20"
            />
        </g>

        {/* Inner cut */}
        <rect
            x="78"
            y="118"
            width="100"
            height="20"
            rx="10"
            fill="#ffffff"
        />
    </svg>
);