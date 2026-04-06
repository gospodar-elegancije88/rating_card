import { useState } from "react";
import star from "./Icons/icon-star.svg";
import thankYou from "./Icons/illustration-thank-you.svg";
import "./RatingCard.css";

function RatingCard() {
  const [selectedRating, setSelectedRating] = useState(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  if (hasSubmitted) {
    return (
      <div className="thank-you-card">
        <div className="thank-you-card-img">
          <img src={thankYou} alt="thank you illustration" />
        </div>
        <p className="selected-text">You selected {selectedRating} out of 5</p>

        <h1>Thank you!</h1>

        <p className="thank-you-text">
          We appreciate you taking the time to give a rating. If you ever need
          more support, don’t hesitate to get in touch!
        </p>
      </div>
    );
  }

  return (
    <div className="rating-card">
      <div className="star-container">
        <img src={star} alt="star icon" className="star-icon" />
      </div>
      <h1>How did we do?</h1>
      <p>
        Please let us know did we with your support request. All feedback is
        appreciated to help us improve our offering!
      </p>

      <div className="rating-buttons">
        <button
          onClick={() => setSelectedRating(1)}
          className={selectedRating === 1 ? "active" : ""}
        >
          1
        </button>
        <button
          onClick={() => setSelectedRating(2)}
          className={selectedRating === 2 ? "active" : ""}
        >
          2
        </button>
        <button
          onClick={() => setSelectedRating(3)}
          className={selectedRating === 3 ? "active" : ""}
        >
          3
        </button>
        <button
          onClick={() => setSelectedRating(4)}
          className={selectedRating === 4 ? "active" : ""}
        >
          4
        </button>
        <button
          onClick={() => setSelectedRating(5)}
          className={selectedRating === 5 ? "active" : ""}
        >
          5
        </button>
      </div>

      <button
        className="submit-btn"
        onClick={() => setHasSubmitted(true)}
        disabled={selectedRating === null}
      >
        Submit
      </button>
    </div>
  );
}
export default RatingCard;
