import React from "react";
import CountUp from "react-countup";
import { FaGem, FaUserTie, FaUser } from "react-icons/fa";

const Statistics = () => {
  return (
    <div className="max-w-7xl mx-auto my-20 space-y-10">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-10">
        DailyScope Statistics
      </h2>
      <p className="text-gray-500 text-sm text-center md:text-base max-w-xl mx-auto mb-10">
        Stay informed with how our platform is growing! Here’s a quick overview
        of our user base, including total registered users, normal users, and
        those who have upgraded to premium for exclusive content access.
      </p>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <CountUp start={1170} end={1200} delay={2} duration={4}>
          {({ countUpRef }) => (
            <div className="bg-[#d6eaf8] p-10 shadow-2xl rounded-2xl text-center space-y-4">
              <FaUser className="text-gray-400 text-4xl mx-auto" />
              <h1 className="text-2xl text-black font-semibold">Total Users</h1>
              <span
                ref={countUpRef}
                className=" font-bold text-4xl text-[#0d1c67]"
              />
            </div>
          )}
        </CountUp>
        <CountUp start={770} end={800} delay={2} duration={4}>
          {({ countUpRef }) => (
            <div className="bg-[#d5f5e3] p-10 shadow-2xl rounded-2xl text-center space-y-4">
              <FaUserTie className="text-blue-500 text-4xl mx-auto" />
              <h1 className="text-2xl text-black font-semibold">
                Regular Users
              </h1>
              <span
                ref={countUpRef}
                className=" font-bold text-4xl text-[#0d1c67]"
              />
            </div>
          )}
        </CountUp>
        <CountUp start={370} end={400} delay={2} duration={4}>
          {({ countUpRef }) => (
            <div className="bg-[#f2d7d5] p-10 shadow-2xl rounded-2xl text-center space-y-4">
              <FaGem className="text-pink-500 text-4xl mx-auto " />
              <h1 className="text-2xl text-black font-semibold">
                Premium Users
              </h1>
              <span
                ref={countUpRef}
                className=" font-bold text-4xl text-[#0d1c67]"
              />
            </div>
          )}
        </CountUp>
      </div>
    </div>
  );
};

export default Statistics;
