import React, { useState } from "react";
import "./App.css";
import RatingCard from "./components/RatingCard";
import ThankYouCard from "./components/ThankYouCard";

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [rating, setRating] = useState(0);

  return (
    <div className="h-screen w-screen flex items-center justify-center">
      {!isSubmitted ? (
        <RatingCard
          onComplete={() => setIsSubmitted(true)}
          setRating={setRating}
          rating={rating}
        />
      ) : (
        <ThankYouCard rating={rating} />
      )}
    </div>
  );
}

export default App;
