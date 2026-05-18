function About() {
  return (
    <section className="about" id="about">
      <div className="about-image reveal">
        <svg className="poster-bg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="500" fill="#0E2A5C" />
          <path fill="#F4ECDC" opacity="0.9" d="M60 80 Q90 60 110 90 Q120 120 90 130 Q60 130 50 110 Q45 90 60 80 Z" />
          <path fill="#F4ECDC" opacity="0.9" d="M320 120 Q345 100 360 130 Q365 160 340 170 Q315 165 310 145 Q310 125 320 120 Z" />
          <path fill="#F4ECDC" opacity="0.85" d="M50 380 Q80 360 100 390 Q110 420 80 435 Q50 435 40 410 Q35 390 50 380 Z" />
          <path fill="#F4ECDC" opacity="0.85" d="M310 400 Q345 385 358 415 Q360 445 330 455 Q300 450 295 425 Q295 405 310 400 Z" />
          <circle cx="200" cy="60" r="14" fill="#C9A24B" opacity="0.8" />
          <circle cx="350" cy="270" r="10" fill="#E84B3C" opacity="0.8" />
          <circle cx="50" cy="240" r="8" fill="#C9A24B" opacity="0.7" />
        </svg>
        <div className="poster-text">Vibes<br />do<br />Atlas<small>desde Leiria</small></div>
      </div>

      <div className="about-text reveal">
        <div className="section-label">Sobre nós</div>
        <h2 className="section-title">Uma <em>casa</em><br />com mundos<br />dentro.</h2>
        <p className="lead">O Atlas é um restaurante e bar no coração de Leiria — um sítio onde a cozinha não tem fronteiras e a noite estica-se sem pressa.</p>
        <p>Do <em>Loco Moco</em> havaiano ao <em>Super Spicy Thai Curry</em>, dos churros mexicanos aos petiscos de partilha — cozinhamos o que nos faz viajar. E a carta de cocktails segue a mesma filosofia: clássicos honestos, criações curiosas, sempre com mão certa.</p>
        <div className="about-stats">
          <div className="stat"><div className="n">4.5</div><div className="l">Avaliação Google</div></div>
          <div className="stat"><div className="n">1.5K+</div><div className="l">Críticas</div></div>
          <div className="stat"><div className="n">€€</div><div className="l">Boa relação</div></div>
        </div>
      </div>
    </section>
  );
}
