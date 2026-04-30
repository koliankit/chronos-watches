export default function WatchSVG({ icon, color, size = 80 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="8" width="24" height="10" rx="3" fill={`${color}22`} stroke={`${color}66`} strokeWidth="1"/>
      <rect x="28" y="62" width="24" height="10" rx="3" fill={`${color}22`} stroke={`${color}66`} strokeWidth="1"/>
      <circle cx="40" cy="40" r="22" fill="#1A1A1E" stroke={color} strokeWidth="1.5"/>
      <circle cx="40" cy="40" r="18" fill="#0A0A0B" stroke={`${color}44`} strokeWidth="0.5"/>
      <circle cx="40" cy="40" r="2" fill={color}/>
      <line x1="40" y1="40" x2="40" y2="26" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="40" y1="40" x2="50" y2="44" stroke={`${color}88`} strokeWidth="1" strokeLinecap="round"/>
      <circle cx="40" cy="22" r="1" fill={`${color}66`}/>
      <circle cx="40" cy="58" r="1" fill={`${color}66`}/>
      <circle cx="22" cy="40" r="1" fill={`${color}66`}/>
      <circle cx="58" cy="40" r="1" fill={`${color}66`}/>
      <text x="40" y="52" textAnchor="middle" fill={`${color}88`} fontSize="5.5" fontFamily="Montserrat,sans-serif" letterSpacing="0.3">
        {icon}
      </text>
    </svg>
  )
}
