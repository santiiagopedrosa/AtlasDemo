function ReviewCard({ text, author }) {
  return (
    <div className="review-card">
      <div className="quote-mark">"</div>
      <div className="review-stars">★★★★★</div>
      <p>{text}</p>
      <div className="author">— {author}</div>
    </div>
  );
}
