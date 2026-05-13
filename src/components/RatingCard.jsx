import React from "react";
import { useState } from "react";
import star from "../assets/icon-star.svg";

function RatingCard({ onComplete, rating, setRating }) {
  const handleSubmit = () => {
    onComplete();
  };

  return (
    <div>
      <div className="bg-[#202630] rounded-[30px] p-[33.6px]!">
        <div className="bg-[#252D37] w-12 h-12 rounded-full flex items-center justify-center">
          <img src={star} alt="" />
        </div>
        <h1 className="text-white text-[28px] font-bold mt-8! mb-4!">
          How did we do?
        </h1>
        <p className="max-w-86.25 text-[#959eac] text-[14.4px]">
          Please let us know how we did with your support request. All feedback
          is appreciated to help us improve our offering!
        </p>
        <div className="flex justify-between my-8!">
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              onClick={() => setRating(num)}
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold cursor-pointer transition-colors
              ${
                rating === num
                  ? "bg-white text-black"
                  : "bg-[#252d37] text-[#959eac] hover:bg-[#fb7413] hover:text-white"
              }`}>
              {num}
            </button>
          ))}
        </div>
        <button
          id="isSubmitted"
          className="bg-[#fb7413] hover:text-black w-full rounded-[22.5px] cursor-pointer py-4! tracking-[2px] font-bold hover:bg-white"
          onClick={handleSubmit}>
          SUBMIT
        </button>
      </div>
    </div>
  );
}

export default RatingCard;
