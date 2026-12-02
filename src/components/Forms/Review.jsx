export default function Review({ onReview, onSubmit }) {
  return (
    <form action="#" className="review-form" onSubmit={onSubmit}>
      <span className="final-actions">
        <button className="btn btn-review" onClick={onReview}>
          Review
        </button>
        <button className="btn btn-submit">Submit</button>
      </span>
    </form>
  );
}
