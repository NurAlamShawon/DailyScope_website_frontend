import React from 'react';
import { Link } from 'react-router';

const PlanSection = () => {
    return (
       <div className="bg-black text-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Choose Your Plan</h2>
        <p className="text-gray-400 text-sm md:text-base">Get the news experience that suits you best</p>
      </div>

      <div className="grid gap-6 grid-cols-1  xl:grid-cols-3 max-w-7xl mx-auto">
        {/* Plan 1 - Premium Individual */}
        <div className="bg-zinc-900 border border-pink-500 p-6 rounded-lg shadow-lg flex flex-col justify-between">
          <div>
            <span className="bg-pink-600 text-white px-3 py-1 text-xs font-bold uppercase rounded">
              Free For 1 Month
            </span>
            <h3 className="text-xl md:text-2xl font-bold mt-4">Premium Individual</h3>
            <p className="text-sm text-gray-400 mt-1 mb-4">FREE FOR 1 MONTH</p>
            <ul className="space-y-2 text-left text-sm text-gray-300">
              <li>• 1 Premium account</li>
              <li>• Cancel anytime</li>
              <li>• 15 hours/month of listening time from our audiobooks subscriber catalog</li>
            </ul>
          </div>
          <div className="mt-6">
            <Link to="/subscription">
              <button className="btn w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold text-sm">
                Try free for 1 month
              </button>
            </Link>
            <p className="text-xs text-gray-400 mt-2">
              Free for 1 month, then $10.99/month after. Offer only available if you haven't tried Premium before.{" "}
              <a href="#" className="underline">Terms apply</a>.
            </p>
          </div>
        </div>

        {/* Plan 2 - Premium Duo */}
        <div className="bg-zinc-900 border border-yellow-400 p-6 rounded-lg shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-xl md:text-2xl font-bold mt-4">Premium Duo</h3>
            <p className="text-sm text-yellow-400 mt-1 mb-4">$14.99 PER MONTH</p>
            <ul className="space-y-2 text-left text-sm text-gray-300">
              <li>• 2 Premium accounts</li>
              <li>• Cancel anytime</li>
              <li>• 15 hours/month of listening time from our audiobooks subscriber catalog (plan manager only)</li>
            </ul>
          </div>
          <div className="mt-6">
            <Link to="/subscription">
              <button className="btn w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold text-sm">
                Get Premium Duo
              </button>
            </Link>
            <p className="text-xs text-gray-400 mt-2">
              For couples who reside at the same address. <a href="#" className="underline">Terms apply</a>.
            </p>
          </div>
        </div>

        {/* Plan 3 - Premium Family */}
        <div className="bg-zinc-900 border border-blue-500 p-6 rounded-lg shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-xl md:text-2xl font-bold mt-4">Premium Family</h3>
            <p className="text-sm text-blue-400 mt-1 mb-4">$16.99 PER MONTH</p>
            <ul className="space-y-2 text-left text-sm text-gray-300">
              <li>• Up to 6 Premium or Kids accounts</li>
              <li>• Block explicit music</li>
              <li>• Access to Spotify Kids</li>
              <li>• Cancel anytime</li>
              <li>• 15 hours/month of listening time from our audiobooks subscriber catalog (plan manager only)</li>
            </ul>
          </div>
          <div className="mt-6">
            <Link to="/subscription">
              <button className="btn w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm">
                Get Premium Family
              </button>
            </Link>
            <p className="text-xs text-gray-400 mt-2">
              For up to 6 family members residing at the same address. <a href="#" className="underline">Terms apply</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
    );
};

export default PlanSection;