function MenuItem({ name, nameEm, suffix, price, desc, tag }) {
  return (
    <div className="menu-item reveal">
      {tag ? <span className="tag">{tag}</span> : null}
      <div className="menu-item-top">
        <h3>{name ? name + " " : ""}<em>{nameEm}</em>{suffix || ""}</h3>
        <div className="dots"></div>
        <span className="price">{price}</span>
      </div>
      <p>{desc}</p>
    </div>
  );
}
