import React from "react";

const Boxes = () => {
  return (
    <>
      <h1 className="text-3xl md:text-4xl text-center mt-[1.5cm] mb-[1cm] font-bold font-jost bg-gradient-to-b from-[#6c54fc] to-[#d051fa] bg-clip-text text-transparent">
        Create Your Professional CV in Some Simple Steps
      </h1>

      <div className="flex flex-col md:flex-row items-center md:space-x-12 space-y-6 md:space-y-0 justify-center font-jost px-4">

        {/* Box 1 */}
         
        <div className="w-[7cm] md:w-[7.5cm] rounded-xl shadow-[0_4px_8px_rgba(0,0,0,0.3),_0_6px_20px_rgba(0,0,0,0.29)] p-4">
        <div className="mt-[-29px]  h-7 w-7 bg-gradient-to-b from-[#6c54fc] to-[#d051fa] text-white text-lg flex items-center justify-center font-bold rounded-full">
  1</div>


          <div className="flex justify-center">
            <img
              src="/images/screenshot.png"
              alt="CV Illustration"
              className="w-[2.5cm] h-[3.5cm] mt-4 rounded"
            />
          </div>
          <h1 className="text-lg text-center font-bold mt-4">Create an Account</h1>
          <p className="text-base  text-justify mt-2 px-2">
            Start by signing up to access your personalized CV builder. It’s fast, secure, and completely free.
          </p>
        </div>

        {/* Box 2 */}
        <div className="w-[7cm] md:w-[7.5cm]  rounded-xl shadow-[0_4px_8px_rgba(0,0,0,0.3),_0_6px_20px_rgba(0,0,0,0.29)] p-4">
          <div className="mt-[-29px]  h-7 w-7 bg-gradient-to-b from-[#6c54fc] to-[#d051fa] text-white text-lg flex items-center justify-center font-bold rounded-full">
  2</div>
          <div className="flex justify-center">
            <img
              src="/images/screenshot.png"
              alt="CV Illustration"
              className="w-[2.5cm] h-[3.5cm] mt-4 rounded"
            />
          </div>
          <h1 className="text-lg text-center font-bold mt-4">Enter Your Details</h1>
          <p className="text-base text-justify mt-2 px-2">
            Fill in your personal, academic, and professional information using our simple and intuitive interface.
          </p>
        </div>

        {/* Box 3 */}
        <div className="w-[7cm] md:w-[7.5cm] rounded-xl shadow-[0_4px_8px_rgba(0,0,0,0.3),_0_6px_20px_rgba(0,0,0,0.29)] p-4">
          <div className="mt-[-29px]  h-7 w-7 bg-gradient-to-b from-[#6c54fc] to-[#d051fa] text-white text-lg flex items-center justify-center font-bold rounded-full">
  3</div>
          <div className="flex justify-center">
            <img
              src="/images/screenshot.png"
              alt="CV Illustration"
              className="w-[2.5cm] h-[3.5cm] mt-4 rounded"
            />
          </div>
          <h1 className="text-lg text-center font-bold mt-4">Download Your CV</h1>
          <p className="text-base text-justify mt-2 px-2">
            Once your details are in place, download your professionally designed CV as a high-quality PDF.
          </p>
        </div>
      </div>

      {/* Button */}
      <div className="flex justify-center">
        <button
          className="
            mt-8
            text-white text-[15px] 
            px-[20px] py-[13px] 
            w-[4.3cm] 
            rounded-full 
            border border-transparent 
            bg-gradient-to-b from-[#6c54fc] to-[#d051fa] 
            shadow-[0_4px_6px_rgba(0,0,0,0.7)] 
            transition-shadow duration-1000 ease-in-out 
            hover:shadow-none 
            cursor-pointer
            font-bold font-jost
          "
        >
          Explore More
        </button>
      </div>
    </>
  );
};

export default Boxes;
