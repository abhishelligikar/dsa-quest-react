interface MascotProps {
  className?: string
  mood?: 'happy' | 'thinking' | 'sad' | 'celebrating' | 'levelup'
}

/** Byte — the friendly DSA by AK mascot with expressive moods. */
export default function Mascot({
  className = '',
  mood = 'happy',
}: MascotProps) {
  const isCelebrating = mood === 'celebrating' || mood === 'levelup'
  const isThinking = mood === 'thinking'
  const isSad = mood === 'sad'
  const blinkStyle: React.CSSProperties = isCelebrating || isThinking || isSad
    ? { display: 'none' }
    : { transformBox: 'fill-box' as any, transformOrigin: 'center' as any }

  // Celebration confetti pieces
  const confetti = isCelebrating
    ? [
        { x: 40, y: 60, color: '#fb7185', delay: '0s' },
        { x: 80, y: 40, color: '#fbbf24', delay: '0.2s' },
        { x: 120, y: 70, color: '#34d399', delay: '0.4s' },
        { x: 160, y: 50, color: '#60a5fa', delay: '0.1s' },
        { x: 200, y: 80, color: '#a78bfa', delay: '0.3s' },
      ]
    : []

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label={`Byte, the friendly DSA by AK mascot (${mood})`}
      style={
        mood === 'levelup'
          ? { animation: 'pulse 2s infinite ease-in-out' }
          : undefined
      }
    >
      <defs>
        <linearGradient id="mascot-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a47eff" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
        <linearGradient id="mascot-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <style>{`
          @keyframes confetti-fall {
            0% { transform: translateY(-40px) rotate(0deg); opacity: 1; }
            100% { transform: translateY(60px) rotate(720deg); opacity: 0; }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          @keyframes think-bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
        `}</style>
      </defs>

      {/* Confetti for celebrating */}
      {confetti.map((c, i) => (
        <rect
          key={i}
          x={c.x}
          y={c.y}
          width={6}
          height={10}
          fill={c.color}
          style={{
            animation: `confetti-fall 1.2s ${c.delay} infinite ease-in`,
            transformOrigin: 'center',
          }}
        />
      ))}

      <ellipse cx="120" cy="219" rx="64" ry="11" fill="#2b2144" opacity="0.1" />

      <path
        d="M120 60c0-20-2-30-2-30"
        stroke="#6d28d9"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="118" cy="24" r="10" fill="#fbbf24" stroke="#d97706" strokeWidth="3" />

      <circle cx="120" cy="124" r="78" fill="url(#mascot-body)" />
      <ellipse cx="96" cy="88" rx="34" ry="24" fill="url(#mascot-shine)" />

      {/* Eyes - different based on mood */}
      <g style={blinkStyle}>
        {isThinking ? (
          <>
            {/* Thinking eyes - looking up */}
            <ellipse cx="91" cy="104" rx="17" ry="19" fill="#fff" />
            <ellipse cx="149" cy="104" rx="17" ry="19" fill="#fff" />
            <circle cx="94" cy="107" r="8" fill="#2b2144" />
            <circle cx="146" cy="107" r="8" fill="#2b2144" />
          </>
        ) : isSad ? (
          <>
            {/* Sad eyes - droopy */}
            <ellipse cx="91" cy="114" rx="17" ry="19" fill="#fff" />
            <ellipse cx="149" cy="114" rx="17" ry="19" fill="#fff" />
            <circle cx="94" cy="117" r="8" fill="#2b2144" />
            <circle cx="146" cy="117" r="8" fill="#2b2144" />
            <path d="M90 128 Q94 132 98 128" stroke="#2b2144" strokeWidth="3" fill="none" />
            <path d="M142 128 Q138 132 134 128" stroke="#2b2144" strokeWidth="3" fill="none" />
          </>
        ) : (
          <>
            {/* Normal/happy eyes */}
            <ellipse cx="91" cy="114" rx="17" ry="19" fill="#fff" />
            <ellipse cx="149" cy="114" rx="17" ry="19" fill="#fff" />
            <circle cx="94" cy="117" r="8" fill="#2b2144" />
            <circle cx="146" cy="117" r="8" fill="#2b2144" />
            <circle cx="97" cy="113" r="2.6" fill="#fff" />
            <circle cx="149" cy="113" r="2.6" fill="#fff" />
          </>
        )}
      </g>

      {/* Cheeks - different colors based on mood */}
      <circle cx="68" cy="142" r="10" fill={isSad ? '#94a3b8' : '#fb7185'} opacity={0.5} />
      <circle cx="172" cy="142" r="10" fill={isSad ? '#94a3b8' : '#fb7185'} opacity={0.5} />

      {/* Mouth - different based on mood */}
      {isThinking ? (
        <>
          {/* Thinking - neutral straight line */}
          <path d="M98 146 Q120 152 142 146" stroke="#2b2144" strokeWidth="5" fill="none" />
          {/* Thought bubbles */}
          <circle cx="170" cy="85" r="6" fill="none" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="180" cy="78" r="4" fill="none" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="186" cy="72" r="3" fill="#cbd5e1" />
        </>
      ) : isSad ? (
        <>
          {/* Sad - downturned mouth */}
          <path d="M98 152 Q120 162 142 152" stroke="#2b2144" strokeWidth="7" fill="none" />
        </>
      ) : isCelebrating ? (
        <>
          {/* Happy - big open smile */}
          <path d="M98 152 Q120 166 142 152" stroke="#2b2144" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M108 160 Q120 172 132 160" stroke="#2b2144" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Normal smile */}
          <path d="M98 146c5 8 11 12 22 12s17-4 22-12" stroke="#2b2144" strokeWidth="7" strokeLinecap="round" fill="none" />
        </>
      )}

      <circle cx="120" cy="180" r="17" fill="#fff" opacity="0.18" />
      <path
        d="M113 174l-4 6 4 6M127 174l4 6-4 6"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}