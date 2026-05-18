function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="reveal">
        <div className="section-label">Visita-nos</div>
        <h2 className="section-title">Estamos<br />à <em>tua</em> espera.</h2>
        <div className="info-block">
          <h4>Morada</h4>
          <p>n.º 59, R. Barão Viamonte<br /><em>2400-137 Leiria</em>, Portugal</p>
        </div>
        <div className="info-block">
          <h4>Horário</h4>
          <p className="hours">
            <span className="day">Seg–Qui</span> 19:00 – 00:00<br />
            <span className="day">Sex–Sáb</span> 19:00 – 02:00<br />
            <span className="day">Domingo</span> 19:00 – 00:00
          </p>
        </div>
        <div className="info-block">
          <h4>Reservas</h4>
          <p><a href="tel:+351917460810" className="reservation-phone">917 460 810</a></p>
        </div>
        <div className="info-block no-border">
          <h4>Segue-nos</h4>
          <p className="social">
            <a href="https://www.instagram.com/atlasleiria/" target="_blank" rel="noopener noreferrer">Instagram → @atlasleiria</a><br />
            <a href="https://m.facebook.com" target="_blank" rel="noopener noreferrer">Facebook → /atlasleiria</a>
          </p>
        </div>
        <div className="visit-cta">
          <a href="tel:+351917460810" className="btn"><span>Reservar mesa →</span></a>
        </div>
      </div>
      <div className="visit-poster reveal">
        <svg viewBox="0 0 400 540" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="540" fill="#0E2A5C" />
          <rect x="30" y="30" width="340" height="480" fill="none" stroke="#F4ECDC" strokeWidth="1.5" opacity="0.5" />
          <text x="200" y="80" textAnchor="middle" fill="#F4ECDC" fontFamily="DM Mono" fontSize="10" letterSpacing="6">— DESDE LEIRIA —</text>
          <text x="200" y="200" textAnchor="middle" fill="#E84B3C" fontFamily="Fraunces" fontSize="92" fontWeight="300" letterSpacing="-2">ATLAS</text>
          <text x="200" y="235" textAnchor="middle" fill="#F4ECDC" fontFamily="Fraunces" fontStyle="italic" fontSize="22" fontWeight="300">restaurante & bar</text>
          <path fill="#F4ECDC" opacity="0.9" d="M60 280 Q90 265 110 290 Q115 320 90 330 Q60 330 50 305 Q48 285 60 280 Z" />
          <path fill="#F4ECDC" opacity="0.9" d="M310 290 Q345 275 358 305 Q358 335 328 345 Q300 340 295 315 Q295 295 310 290 Z" />
          <path fill="#C9A24B" opacity="0.85" d="M70 380 Q100 365 120 395 Q125 425 95 435 Q65 430 58 405 Q55 390 70 380 Z" />
          <path fill="#E84B3C" opacity="0.85" d="M300 380 Q335 365 348 395 Q352 425 320 435 Q290 430 285 405 Q285 390 300 380 Z" />
          <line x1="100" y1="450" x2="300" y2="450" stroke="#F4ECDC" strokeWidth="1" opacity="0.4" />
          <text x="200" y="475" textAnchor="middle" fill="#F4ECDC" fontFamily="Fraunces" fontStyle="italic" fontSize="14" fontWeight="300">petiscos · cocktails · noite</text>
          <text x="200" y="495" textAnchor="middle" fill="#F4ECDC" fontFamily="DM Mono" fontSize="9" letterSpacing="4" opacity="0.7">R. BARÃO VIAMONTE 59</text>
        </svg>
      </div>
    </section>
  );
}
