function Hero() {
  return (
    <section className="hero">
      <svg className="cutout c1" viewBox="0 0 100 100"><path fill="#F4ECDC" d="M50 8 Q72 18 78 42 Q82 62 65 78 Q48 92 30 80 Q12 66 16 44 Q22 18 50 8 Z" /></svg>
      <svg className="cutout c2" viewBox="0 0 100 100"><path fill="#F4ECDC" d="M20 50 Q15 25 40 18 Q70 12 82 35 Q92 58 75 75 Q55 92 35 82 Q18 72 20 50 Z M40 45 Q50 35 60 45 Q55 55 45 55 Z" /></svg>
      <svg className="cutout c3" viewBox="0 0 100 100"><path fill="#F4ECDC" d="M50 5 C60 22 78 28 82 50 C86 72 65 88 50 88 C35 88 14 72 18 50 C22 28 40 22 50 5 Z" /></svg>
      <svg className="cutout c4" viewBox="0 0 100 100"><path fill="#E84B3C" d="M50 10 Q75 15 80 40 Q85 65 65 80 Q45 90 28 75 Q12 60 18 38 Q25 15 50 10 Z" /></svg>
      <svg className="cutout c5" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#C9A24B" /></svg>

      <div className="hero-meta">
        <span>Est. Leiria</span><span className="dot"></span>
        <span>Restaurante · Bar</span><span className="dot"></span>
        <span>Petiscos · Cocktails</span>
      </div>

      <h1>Atlas<em>— restaurante & bar</em></h1>

      <p className="hero-tagline">
        Onde os sabores do mundo se encontram numa mesa só.<br />
        Petiscos honestos, cocktails curiosos e uma noite que não tem pressa.
      </p>

      <div className="hero-bottom">
        <div>2400-137 · Leiria, Portugal · R. Barão Viamonte</div>
        <div className="scroll-cue"><div className="line"></div><span>Descobre</span></div>
      </div>
    </section>
  );
}
