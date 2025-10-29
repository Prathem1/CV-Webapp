import React from 'react';

const Component1 = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-6  font-jost">

      {/* Left Side - Text */}

      <div className="p-4 w-full md:w-1/2 mt-[2.5cm] md:mt-30">
        <h1 className="
         text-3xl md:text-5xl 
                  font-bold leading-snug 
              bg-gradient-to-b from-[#6c54fc] to-[#d051fa]
              bg-clip-text text-transparent
              ml-0 md:ml-6
              mt-6 md:mt-10
                mb-4 md:mb-6
              ">
          <span>Create a</span>
          <br />
          <span className="block mt-4 md:mt-6">
            Compelling CV <span className="text-gray-700">within</span>
          </span>
          <span className="block mt-4 md:mt-6 text-gray-700">
            5 To 10 Minutes
          </span>
        </h1>

        <p className="text-xl md:text-2xl ml-0 md:ml-6 mt-4 md:mt-6 mb-2 md:mb-4">
          CV Generator Web Application.
        </p>

        <p className="text-base md:text-lg ml-0 md:ml-6 mt-2 md:mt-4 mb-4 md:mb-6">
          Create a polished, professional CV effortlessly.
          <br />
          <span className="text-blue-700 mt-2 inline-block">
            Just enter your details, and let our web app take care of the rest in seconds.
          </span>
        </p>


        <div className="ml-0 md:ml-6 mt-6">
          <a href="/custom-pages/Page1R index.html">
            <button
              className="
              text-white text-[13px] 
              px-[15px] py-[9px] 
              w-[3.5cm] h-[1.1cm] 
              rounded-full border border-transparent 
              bg-gradient-to-b from-[#6c54fc] to-[#d051fa] 
              shadow-[0_4px_6px_rgba(0,0,0,0.7)] 
              transition-shadow duration-1000 ease-in-out 
              hover:shadow-none 
              overflow-hidden cursor-pointer font-bold
              md:w-[4.3cm] md:h-[1.3cm] md:text-[15px] 
              md:px-[20px] md:py-[13px]
            "
            >
              Click Me
            </button></a>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="w-full md:w-1/3 flex items-center justify-center md:justify-start">
        <img
          src="/images/screenshot.png"
          alt="CV Illustration"
          className="w-[220px] h-[300px] mt-4 md:w-[250px] md:h-[350px] md:mt-24 shadow-2xl rounded"
        />
      </div>

    </div>
  );
};

export default Component1;
