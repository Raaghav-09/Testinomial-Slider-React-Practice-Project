import React, { useState } from "react";
import Testimonial from "./components/Testimonial";
import reviews from "./data";

const App = () => {
  const [index,setIndex] = useState(0) ; 
  return (
  <div className="bg-gray-200 flex flex-col w-[100vw] h-[100vh] justify-center items-center text-center">
    <div className="text-center">
      <h2 className="text-4xl font-bold"> Our Testimonials </h2>
      <div className="bg-violet-400 h-[4px] w-1/5 mt-1 mx-auto"></div>
      <Testimonial reviews={reviews} index={index} setIndex={setIndex}/>
    </div>
  </div>)
};

export default App;
