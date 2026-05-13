import React from "react";
import thk from "../assets/illustration-thank-you.svg";

function ThankYouCard({ rating }) {
  return (
    <div className="bg-[#202630] rounded-[30px] p-[33.6px]! ">
      <img src={thk} alt="" className="mx-auto!" />
      <div className="mt-6! bg-[#252d37] w-48.25 text-center py-[6.4px]! rounded-[22.5px] mx-auto!">
        <h3 className=" text-[#fb7413] text-[14.4px]/[1.5] ">
          You selected {rating} out of 5
        </h3>
      </div>
      <p className="mt-8! mb-4! text-center text-white text-[28px] font-bold">
        Thank You!
      </p>
      <p className="text-[#959eac] text-center max-w-87.5 ">
        We appreciate you taking the time to give a rating. If you ever need
        more support, don’t hesitate to get in touch!
      </p>
    </div>
  );
}

export default ThankYouCard;
