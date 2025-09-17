import React, { useState } from "react";
import img1 from "../components/Images/Coffee 1.jpg";
import img2 from "../components/Images/Coffee 3.jpg";
import img3 from "../components/Images/Coffee 3.webp";
import img4 from "../components/Images/Coffee 4.webp";
import img5 from "../components/Images/Coffee 5.webp";
import img6 from "../components/Images/Coffee 6.webp";
import img7 from "../components/Images/Coffee 7.webp";
import img8 from "../components/Images/Coffee.jpg";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

function Carousel() {
  const imageslide = [img8, img2, img3, img4, img5, img6, img7, img1];
  const [currentindex, setCurrentIndex] = useState(0);

  const Next = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imageslide.length);
  };

  const Previous = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + imageslide.length) % imageslide.length
    );
  };
  return (
    <div className=" relative w-full mx-auto overflow-hidden h-[700px]">
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentindex * 100}%)` }}
      >
        {imageslide.map((img, i) => (
          <div key={i} className="flex-shrink-0 w-full h-full">
            <img
              src={img}
              className="w-full h-full object-cover"
              alt={`slide-${i}`}
            />
          </div>
        ))}
      </div>
      <button
        onClick={Previous}
        className="absolute left-4 top-100 -translate-y-1/2 z-30 bg-white/50 hover:bg-[#443627] p-2 rounded-full shadow transform transition duration-500 hover:scale-110"
      >
        <BsArrowLeft className="w-6 h-6 text-gray-800 hover:text-white " />
      </button>
      <button
        onClick={Next}
        className="absolute right-4 top-100 -translate-y-1/2 z-30 bg-white/50 hover:bg-[#443627] p-2 rounded-full shadow transform transition duration-500 hover:scale-110"
      >
        <BsArrowRight className="w-6 h-6 text-gray-800 hover:text-white " />
      </button>
    </div>
  );
}

export default Carousel;
