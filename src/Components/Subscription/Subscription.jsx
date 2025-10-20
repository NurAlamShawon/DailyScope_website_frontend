// Subscription.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router";
// import { ValueContext } from "../../Context/ValueContext";

const Subscription = () => {
  //   const { currentuser } = useContext(ValueContext);
  const navigate = useNavigate();

  const [duration, setDuration] = useState(1); // in minutes/days
  const [price, setPrice] = useState(10);

  const handleDurationChange = (e) => {
    const value = parseInt(e.target.value);
    setDuration(value);
    if (value === 1) setPrice(10);
    else if (value === 5) setPrice(100);
    else if (value === 10) setPrice(180);
  };

  const handleSubscribe = async () => {
    // const durationMs = duration === 1 ? 60000 : duration * 24 * 60 * 60 * 1000;
    // const expirationTime = Date.now() + durationMs;

    navigate("/payment", {
      state: {
        price,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 text-white flex flex-col items-center justify-start py-10 px-4">
      <div className="w-full max-w-4xl mb-10">
        <img
          src="https://i.postimg.cc/rsLmFvPG/maxim-ilyahov-0a-Rycsf-H57-A-unsplash.jpg"
          alt="subscription banner"
          className="w-full rounded-xl shadow-2xl"
        />
      </div>

      <div className="bg-white text-gray-900 w-full max-w-lg p-8 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-4 text-center text-blue-900">
          Upgrade to Premium
        </h1>
        <p className="text-center mb-6 text-gray-600">
          Choose your subscription duration and unlock premium features!
        </p>

        <label className="block text-sm font-medium mb-2">
          Select Duration:
        </label>
        <select
          onChange={handleDurationChange}
          value={duration}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 mb-4"
        >
          <option value={1}>1 Minute (Test Only)</option>
          <option value={5}>5 Days</option>
          <option value={10}>10 Days</option>
        </select>

        <div className="mb-6">
          <p className="text-xl font-semibold">
            Price: <span className="text-blue-900">${price}</span>
          </p>
        </div>

        <button
          onClick={handleSubscribe}
          className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
        >
          Take Subscription
        </button>
      </div>
    </div>
  );
};

export default Subscription;
