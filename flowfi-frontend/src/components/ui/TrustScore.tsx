function getTrustScoreColor(score: number): string {
  if (score >= 80) return '#22C55E'
  if (score >= 60) return '#FBBF24'
  return '#DC2626'
}

interface TrustScoreProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

export default function TrustScore({ score, size = 'md', showLabel = true }: TrustScoreProps) {
  const color = getTrustScoreColor(score)
  const radius = size === 'lg' ? 36 : size === 'md' ? 28 : 20
  const stroke = size === 'lg' ? 4 : 3
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const dim = (radius + stroke) * 2
  const fontSize = size === 'lg' ? 'text-lg' : size === 'md' ? 'text-sm' : 'text-xs'

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: dim, height: dim }}>
        <svg width={dim} height={dim} className="-rotate-90">
          <circle cx={dim / 2} cy={dim / 2} r={radius} fill="none" stroke="rgba(45,55,72,0.6)" strokeWidth={stroke} />
          <circle
            cx={dim / 2} cy={dim / 2} r={radius}
            fill="none" stroke={color} strokeWidth={stroke}
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <span className={`absolute inset-0 flex items-center justify-center font-bold ${fontSize}`} style={{ color }}>
          {score}
        </span>
      </div>
      {showLabel && <span className="text-xs text-[#A1A1AA]">Trust Score</span>}
    </div>
  )
}
