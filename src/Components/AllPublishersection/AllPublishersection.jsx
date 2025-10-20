import { useQuery } from '@tanstack/react-query';
import React from 'react';
import UseAxios from '../../Hooks/UseAxios';

const AllPublishersection = () => {
    const {axiosInstance}=UseAxios();
     const { data: publishers = [], isLoading } =useQuery ({
    queryKey: ["publishers"],
    queryFn: async () => {
      const res = await axiosInstance.get("/publishers");
      return res.data;
    },
  });

  if (isLoading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="py-10 px-4">
      <h2 className="text-2xl font-bold mb-6 text-center text-[#03373D]">Our Publishers</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
        {publishers.map((publisher) => (
          <div
            key={publisher._id}
            className="bg-white rounded shadow p-4 flex flex-col items-center hover:scale-105 transition"
          >
            <img
              src={publisher.logoUrl}
              alt={publisher.name}
              className="w-16 h-16 object-contain mb-2"
            />
            <p className="text-sm font-semibold text-gray-800 text-center">{publisher.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllPublishersection;