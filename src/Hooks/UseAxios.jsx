import axios from "axios";
import React from "react";

const axiosInstance = axios.create({
  baseURL: "https://library-management-website-server-1p15lof5v.vercel.app",
});

const UseAxios = () => {
  return axiosInstance;
};

export default UseAxios;
