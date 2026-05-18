function Marquee() {
  const items = ["Loco Moco", "Margaritas", "Tábua de Petiscos", "Mexican Churros", "Super Spicy Thai Curry", "Focaccia", "Florida Daiquiri", "Affogato"];
  const track = items.map((item, i) => <span key={i}>{item} <span className="star">✦</span>{" "}</span>);
  return (
    <div className="marquee">
      <div className="marquee-track">
        <span>{track}</span>
        <span>{track}</span>
      </div>
    </div>
  );
}
