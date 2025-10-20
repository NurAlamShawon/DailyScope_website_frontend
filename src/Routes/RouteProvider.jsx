import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import AuthenticationLayout from "../Layouts/AuthenticationLayout";
import Login from "../Components/Login/Login";
import Registration from "../Components/Registration/Registration";
import AddArticle from "../Components/AddArticle/AddArticle";
import AllArticles from "../Components/AllArticles/AllArticles";
import Subscription from "../Components/Subscription/Subscription";
import Dashboard from "../Components/Dashboard/Dashboard";
import MyArticles from "../Components/MyArticles/MyArticles";
import PremiumArticles from "../Components/PremiumArticles/PremiumArticles";
import ErrorPage from "../Components/ErrorPage/ErrorPage";
import { Component } from "react";
import ArticleDetails from "../Components/ArticleDetails/ArticleDetails";
import Payment from "../Components/Payment/Payment";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "add-article",
        Component: AddArticle,
      },
      {
        path: "all-articles",
        Component: AllArticles,
      },
      {
        path: "subscription",
        Component: Subscription,
      },
      {
        path: "dashboard",
        Component: Dashboard,
      },
      {
        path: "my-articles",
        Component: MyArticles,
      },
      {
        path: "premium-articles",
        Component: PremiumArticles,
      },
    ],
  },
  {
    path: "authentication",
    Component: AuthenticationLayout,
    children: [
      { index: true, Component: Login },
      { path: "registration", Component: Registration },
    ],
  },
  {
    path: "/*",
    Component: ErrorPage,
  },
  { path: "articles/:id", Component: ArticleDetails },
   { path: "payment", Component: Payment },
]);

export default router;
