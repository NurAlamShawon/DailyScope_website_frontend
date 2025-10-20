import React from "react";
import { Typewriter } from "react-simple-typewriter";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";

const Herosection = () => {
  return (
    <div className="max-w-7xl mx-auto my-10 shadow-2xl rounded-2xl xl:p-10 p-1">
      <div className="xl:flex flex-row items-center justify-between">
        <div className="space-y-5">
          <h1 className="text-3xl text-black font-semibold">
            Human stories & ideas
          </h1>
          <p className="text-xl text-black">
            A place to{" "}
            <span
              style={{
                color: "MediumAquamarine",
                fontWeight: "bold",
                marginLeft: "2px",
              }}
            >
              <Typewriter
                words={["read", "write", "deepen your understanding"]}
                loop={5} // Set to `false` to type once, or `true` for infinite
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </p>
          <button className="btn p-6 border-2 border-white bg-blue-950 hover:bg-blue-900 transform ease-in text-white rounded-3xl">
            Start Reading
          </button>
        </div>
        <div className=" xl:w-1/2 rounded-2xl overflow-hidden xl:mt-0 mt-2">
          <Carousel
            infiniteLoop={true}
            autoPlay={true}
            transitionTime={1000}
            showThumbs={false}
            showArrows={false}
            showStatus={false}
            showIndicators={false}
            stopOnHover={false}
          >
            <div>
              <img
                src="https://i.postimg.cc/x1LHVMcY/markus-winkler-a-Id-x-YRTl-Ec-unsplash.jpg"
                className="w-full"
                alt=""
              />
            </div>
            <div>
              <img
                src="https://i.postimg.cc/dQSG2JbM/adeolu-eletu-E7-RLg-Ujjazc-unsplash.jpg"
                className="w-full"
                alt=""
              />
            </div>
            <div>
              <img
                src="https://i.postimg.cc/J0gJMQN7/absolutvision-b-Sl-HKWxx-Xak-unsplash.jpg"
                className="w-full"
                alt=""
              />
            </div>
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default Herosection;
