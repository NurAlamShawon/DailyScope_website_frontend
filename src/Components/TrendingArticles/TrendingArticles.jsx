import React from "react";
import { useQuery } from "@tanstack/react-query";
import UseAxios from "../../Hooks/UseAxios";
import { Link } from "react-router";

const TrendingArticles = () => {
  const { axiosInstance } = UseAxios();

  const { data: trending = [], isLoading } = useQuery({
    queryKey: ["trending"],
    queryFn: async () => {
      const res = await axiosInstance.get("/articles/trending");
      return res.data;
    },
  });

  if (isLoading)
    return <p className="text-center py-10">Loading trending articles...</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-center text-[#03373D] mb-6">
        🔥 Trending Articles
      </h2>

      <div className="carousel carousel-center rounded-box space-x-4 p-4 bg-white shadow-md">
        {trending.map((article, index) => (
          <div
            key={index}
            className="carousel-item flex-shrink-0 w-72 md:w-80 lg:w-96 bg-base-100 shadow rounded-lg overflow-hidden border"
          >
            <div className="w-full h-40 overflow-hidden">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold text-[#03373D]">
                {article.title}
              </h3>
              <p className="text-sm text-gray-500">{article.publisher}</p>
              <p className="text-sm text-gray-600">👁️ Views: {article.views}</p>
              <Link
                to={`/article/${article._id}`}
                className="btn btn-sm btn-outline btn-info mt-2"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingArticles;
