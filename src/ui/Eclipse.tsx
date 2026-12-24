// Static decorative geometry. No texture downloads or rendering context.
export function Eclipse() {
  return <svg className="eclipse" aria-hidden="true" viewBox="0 0 900 320" fill="none">
    <defs>
      <radialGradient id="halo">
        <stop stopColor="#fff5de" />
        <stop offset=".09" stopColor="#ffcd91" stopOpacity=".85" />
        <stop offset=".4" stopColor="#b08056" stopOpacity=".28" />
        <stop offset="1" stopColor="#443133" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sphere" cx=".6" cy=".68" r=".75">
        <stop stopColor="#05070d" />
        <stop offset=".68" stopColor="#080c14"/>
        <stop offset=".87" stopColor="#223044"/>
        <stop offset=".95" stopColor="#67615a"/>
        <stop offset="1" stopColor="#edc89b"/>
      </radialGradient>
      <linearGradient id="rim" x2=".65" y2=".6">
        <stop stopColor="white"/><stop offset=".5" stopColor="#e3b67c"/>
        <stop offset="1" stopColor="#758faa" stopOpacity=".18"/>
      </linearGradient>
    </defs>
    {Array.from({length:165},(_,i)=><circle key={i} cx={(i*419.4)%899} cy={(i*i*73.3)%319}
      r={i%11===0?1.15:.7} opacity={.22+i%6*.1} fill="#d2e7ff"/>)}
    <g transform="rotate(-18 506 160)" stroke="#a1c4e0" strokeWidth=".7">
      <ellipse cx="506" cy="160" rx="372" ry="123" opacity=".32"/>
      <ellipse cx="506" cy="160" rx="316" ry="100" opacity=".38" strokeDasharray="2 6"/>
      <ellipse cx="506" cy="160" rx="248" ry="180" opacity=".2"/>
      <circle cx="134" cy="160" r="4" fill="#e8c697" stroke="none"/>
      <circle cx="134" cy="160" r="10" stroke="#e8c697" opacity=".5"/>
    </g>
    <circle cx="406" cy="89" r="206" fill="url(#halo)" />
    <circle cx="513" cy="168" r="133" fill="url(#sphere)" stroke="url(#rim)" strokeWidth="2" />
    <g transform="rotate(-18 506 160)">
      <path d="M102 160a404 76 0 0 0 808 0" stroke="#cfaf85" opacity=".7" />
      <path d="M134 160a372 123 0 0 0 744 0" stroke="#a1c4e0" opacity=".35" />
      <circle cx="506" cy="236" r="3.5" fill="#edc89b" />
      <circle cx="506" cy="236" r="9" stroke="#edc89b" opacity=".46" />
    </g>
    <path d="M403 78l2 10 18 2-18 2-2 10-2-10-18-2 18-2z" fill="#fff7de"/>
  </svg>
}
