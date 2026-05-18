function Menu() {
  return (
    <section className="menu" id="menu">
      <div className="reveal">
        <div className="section-label">Menu · Selecção</div>
        <h2 className="section-title">Sabores <em>sem</em><br />passaporte.</h2>
      </div>
      <div className="menu-grid">
        {MENU_ITEMS.map((item, i) => <MenuItem key={i} {...item} />)}
      </div>
      <div className="menu-cta reveal">
        <a href="#" className="btn"><span>Ver menu completo →</span></a>
        <a href="#visit" className="btn outline"><span>Reservar mesa</span></a>
      </div>
    </section>
  );
}
