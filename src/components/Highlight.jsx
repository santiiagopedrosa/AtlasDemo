function Highlight() {
  return (
    <section className="highlight">
      <div className="highlight-visual reveal">
        <svg viewBox="0 0 400 440">
          <g transform="translate(200,220)">
            <path d="M -100 -50 L 100 -50 L 10 70 L -10 70 Z" fill="#0E2A5C" />
            <ellipse cx="0" cy="-50" rx="100" ry="14" fill="#081A3D" />
            <ellipse cx="0" cy="-50" rx="90" ry="10" fill="#0E2A5C" />
            <path d="M -110 -60 L 110 -60 L 12 80 L 12 130 L 50 140 L 50 148 L -50 148 L -50 140 L -12 130 L -12 80 Z" fill="none" stroke="#F4ECDC" strokeWidth="3" strokeLinejoin="round" />
            <ellipse cx="0" cy="-60" rx="110" ry="14" fill="none" stroke="#F4ECDC" strokeWidth="3" />
            <circle cx="-20" cy="-30" r="10" fill="#C9A24B" />
            <circle cx="-23" cy="-33" r="3" fill="#F4ECDC" opacity="0.6" />
            <line x1="40" y1="-90" x2="-10" y2="-25" stroke="#F4ECDC" strokeWidth="2" />
            <path d="M 25 -55 Q 40 -45 30 -30 Q 18 -25 22 -40 Z" fill="#C9A24B" />
            <circle cx="20" cy="0" r="3" fill="#F4ECDC" opacity="0.6" />
            <circle cx="-30" cy="10" r="2" fill="#F4ECDC" opacity="0.7" />
            <circle cx="40" cy="20" r="2.5" fill="#F4ECDC" opacity="0.5" />
            <circle cx="-10" cy="-20" r="1.5" fill="#F4ECDC" opacity="0.8" />
          </g>
          <text x="60" y="60" fill="#F4ECDC" fontFamily="Fraunces" fontSize="28" opacity="0.7">✦</text>
          <text x="320" y="80" fill="#F4ECDC" fontFamily="Fraunces" fontSize="22" opacity="0.6">✦</text>
          <text x="50" y="380" fill="#F4ECDC" fontFamily="Fraunces" fontSize="20" opacity="0.6">✦</text>
          <text x="340" y="400" fill="#F4ECDC" fontFamily="Fraunces" fontSize="26" opacity="0.7">✦</text>
        </svg>
      </div>
      <div className="highlight-text reveal">
        <div className="section-label">Hora do <em>aperitivo</em></div>
        <h2>O bar <em>nunca</em><br />dorme cedo.</h2>
        <p>Carta de cocktails que viaja entre Havana e Bangkok, com paragens em Florida e na Cidade do México. Mixology de mão certa, copos honestos e a música certa para a noite esticar.</p>
        <p><strong>Aberto até tarde</strong> · das 19h até pelo menos a meia-noite. Vai pelos petiscos, fica pelo Daiquiri.</p>
        <div className="signature-mark">— a casa</div>
      </div>
    </section>
  );
}
