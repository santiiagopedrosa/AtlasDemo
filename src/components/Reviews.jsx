function Reviews() {
  const duplicated = [...REVIEWS, ...REVIEWS];
  return (
    <section className="reviews">
      <div className="reviews-intro reveal">
        <div className="section-label">O que dizem</div>
        <h2 className="section-title">Mil <em>quinhentas</em><br />vozes — e contam.</h2>
        <div className="rating-display">
          <div className="rating-big">4,5</div>
          <div className="rating-info">★★★★★<br />1.493 avaliações<br />no Google</div>
        </div>
      </div>
      <div className="reviews-track">
        {duplicated.map((r, i) => <ReviewCard key={i} text={r.text} author={r.author} />)}
      </div>
    </section>
  );
}
