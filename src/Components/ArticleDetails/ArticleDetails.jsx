import { useQuery } from '@tanstack/react-query';
import React, { useEffect } from 'react';
import UseAxios from '../../Hooks/UseAxios';
import { useParams } from 'react-router';

const ArticleDetails = () => {
   const { id } = useParams();
  const { axiosInstance } = UseAxios();

  const { data: article, isLoading } = useQuery({
    queryKey: ["article", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/articles/${id}`);
      return res.data;
    },
  });

  // 🔼 Increase view count on mount
  useEffect(() => {
    axiosInstance.patch(`/articles/${id}/view`).catch(console.error);
  }, [id]);

  if (isLoading) return <div className="text-center py-10">Loading article...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4 text-[#03373D]">{article.title}</h1>
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-64 object-cover rounded mb-4"
      />
      <p className="text-sm text-gray-500 mb-2">Publisher: {article.publisher}</p>
      <p className="text-base text-gray-800">{article.description}</p>
      <p className="text-xs text-gray-500 mt-4">Views: {article.views || 0}</p>
    </div>
  );
};

export default ArticleDetails;