function Gallery() {
  return (
    <section className="gallery" id="vibe">
      <div className="reveal">
        <div className="section-label">O Ambiente</div>
        <h2 className="section-title section-title--ink">Uma <em>noite</em> no<br />Atlas, em peças.</h2>
      </div>
      <div className="gallery-grid">
        <div className="tile t1 reveal">
          <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="320" fill="#0E2A5C" />
            <path fill="#F4ECDC" opacity="0.9" d="M80 60 Q120 40 145 75 Q160 110 130 130 Q90 135 70 105 Q60 75 80 60 Z" />
            <path fill="#E84B3C" opacity="0.95" d="M280 80 Q320 70 340 100 Q345 130 315 145 Q280 145 270 115 Q265 90 280 80 Z" />
            <path fill="#C9A24B" opacity="0.8" d="M60 200 Q100 180 130 210 Q140 245 110 260 Q70 265 55 235 Q50 215 60 200 Z" />
            <path fill="#F4ECDC" opacity="0.7" d="M270 220 Q320 210 340 245 Q345 280 310 290 Q275 285 265 255 Q260 235 270 220 Z" />
            <circle cx="200" cy="160" r="6" fill="#F4ECDC" />
          </svg>
          <div className="tile-label">— Interior · Salão principal</div>
        </div>
        <div className="tile t2 reveal">
          <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="220" fill="#E84B3C" />
            <g transform="translate(200,110)">
              <ellipse cx="0" cy="-30" rx="80" ry="10" fill="#0E2A5C" />
              <path d="M -80 -30 L 80 -30 L 8 50 L -8 50 Z" fill="#0E2A5C" />
              <path d="M -90 -38 L 90 -38 L 10 60 L 10 80 L 40 88 L 40 92 L -40 92 L -40 88 L -10 80 L -10 60 Z" fill="none" stroke="#F4ECDC" strokeWidth="2" />
              <circle cx="-15" cy="-15" r="6" fill="#C9A24B" />
            </g>
          </svg>
          <div className="tile-label">— Cocktails · Carta de autor</div>
        </div>
        <div className="tile t3 reveal">
          <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice">
            <rect width="300" height="400" fill="#8FB4A3" />
            <path fill="#0E2A5C" d="M50 80 Q80 60 110 90 Q120 130 90 150 Q60 155 45 125 Q40 95 50 80 Z" />
            <path fill="#F4ECDC" d="M180 130 Q220 110 240 145 Q245 180 215 195 Q180 195 170 165 Q165 140 180 130 Z" />
            <path fill="#E84B3C" d="M70 270 Q110 250 135 285 Q140 320 110 335 Q70 335 60 305 Q55 280 70 270 Z" />
            <circle cx="220" cy="290" r="40" fill="#C9A24B" opacity="0.8" />
          </svg>
          <div className="tile-label">— Pratos · Loco Moco</div>
        </div>
        <div className="tile t4 reveal">
          <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="320" fill="#C9A24B" />
            <text x="200" y="180" textAnchor="middle" fill="#0E2A5C" fontFamily="Fraunces" fontStyle="italic" fontSize="72" fontWeight="300">noite</text>
            <text x="200" y="225" textAnchor="middle" fill="#0E2A5C" fontFamily="DM Mono" fontSize="11" letterSpacing="6">DE TERÇA A DOMINGO</text>
            <text x="60" y="60" fill="#0E2A5C" fontFamily="Fraunces" fontSize="32" opacity="0.7">✦</text>
            <text x="320" y="280" fill="#0E2A5C" fontFamily="Fraunces" fontSize="32" opacity="0.7">✦</text>
          </svg>
          <div className="tile-label">— Horário</div>
        </div>
        <div className="tile t5 reveal">
          <svg viewBox="0 0 300 240" preserveAspectRatio="xMidYMid slice">
            <rect width="300" height="240" fill="#0E2A5C" />
            <text x="150" y="130" textAnchor="middle" fill="#E84B3C" fontFamily="Fraunces" fontStyle="italic" fontSize="56" fontWeight="400">4,5★</text>
            <text x="150" y="165" textAnchor="middle" fill="#F4ECDC" fontFamily="DM Mono" fontSize="9" letterSpacing="4" opacity="0.8">1.493 CRÍTICAS</text>
          </svg>
          <div className="tile-label">— No Google</div>
        </div>
        <div className="tile t6 reveal">
          <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="240" fill="#ECDFC4" />
            <path d="M40 120 Q120 60 200 120 T 360 120" stroke="#0E2A5C" strokeWidth="3" fill="none" />
            <circle cx="100" cy="90" r="8" fill="#E84B3C" />
            <circle cx="200" cy="125" r="6" fill="#0E2A5C" />
            <circle cx="300" cy="98" r="8" fill="#C9A24B" />
            <text x="200" y="200" textAnchor="middle" fill="#0E2A5C" fontFamily="Fraunces" fontStyle="italic" fontSize="22" fontWeight="300">do petisco ao último copo</text>
          </svg>
          <div className="tile-label">— A noite, em curva</div>
        </div>
      </div>
    </section>
  );
}
