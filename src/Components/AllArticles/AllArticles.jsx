import React, { useState } from 'react';
import UseAxios from '../../Hooks/UseAxios';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';

const AllArticles = () => {
     const { axiosInstance } = UseAxios();
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);


  const { data: articles = [], refetch, isLoading } = useQuery({
    queryKey: ["articles", search, selectedTags],
    queryFn: async () => {
      const tagString = selectedTags.join(",");
      const res = await axiosInstance.get(`/articles?search=${search}&tags=${tagString}`);
      return res.data;
    },
  });

  const tags = ["Politics", "Technology", "Health", "Business", "World", "Entertainment"];

  const handleTagToggle = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
    refetch();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center text-[#03373D]">All Articles</h1>

      {/* Filter Section */}
      <form onSubmit={handleSearch} className="mb-4 flex mx-auto flex-col md:flex-row items-center gap-4">
        <input
          type="text"
          placeholder="Search by title or description"
          className="input input-bordered w-full md:w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Search
        </button>
      </form>

      {/* Tag Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <button
            key={tag}
            className={`badge badge-lg cursor-pointer ${
              selectedTags.includes(tag) ? "badge-primary" : "badge-outline"
            }`}
            onClick={() => handleTagToggle(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
       {isLoading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <div
              key={article._id}
              className="card bg-white shadow-md border border-gray-100 hover:shadow-lg transition"
            >
              <figure>
                <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-lg">{article.title}</h2>
                <p className="text-sm text-gray-600 line-clamp-2">{article.description}</p>
                <p className="text-xs text-gray-400 mt-2">Views: {article.views || 0}</p>
                <div className="card-actions mt-4 justify-end">
                  <Link
                    to={`/articles/${article._id}`}
                    className="btn btn-sm btn-outline btn-primary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllArticles;