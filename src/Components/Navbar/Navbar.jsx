import React, { useContext, useEffect, useState } from "react";
import DailyScopeLogo from "../DailyScopeLogo/DailyScopeLogo";
import { ValueContext } from "../../Context/ValueContext";
import { NavLink, useNavigate } from "react-router";

const Navbar = () => {
  const [theme, setTheme] = useState("light");
  const { currentuser, signout } = useContext(ValueContext);
  const navigate = useNavigate();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handlelogin = () => {
    if (currentuser) {
      signout();
    } else {
      navigate("authentication");
    }
  };

  return (
    <div className="navbar bg-base-100 shadow-sm xl:px-20 px-1 ">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to={"/"}>
                <p>Home</p>
              </NavLink>
            </li>
            <li>
              <NavLink to={"add-article"}>
                <p>Add Article</p>
              </NavLink>
            </li>
            <li>
              <NavLink to={"all-articles"}>
                <p>All Articles</p>
              </NavLink>
            </li>
            <li>
              <NavLink to={"subscription"}>
                <p>Subscription</p>
              </NavLink>
            </li>
            <li>
              <NavLink to={"dashboard"}>
                <p>Dashboard</p>
              </NavLink>
            </li>
            <li>
              <NavLink to={"my-articles"}>
                <p>My Articles</p>
              </NavLink>
            </li>
            <li>
              <NavLink to={"premium-articles"}>
                <p>Premium Articles</p>
              </NavLink>
            </li>
          </ul>
        </div>
        <DailyScopeLogo></DailyScopeLogo>
      </div>
      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink to={"/"}>
              <p>Home</p>
            </NavLink>
          </li>
          <li>
            <NavLink to={"add-article"}>
              <p>Add Article</p>
            </NavLink>
          </li>
          <li>
            <NavLink to={"all-articles"}>
              <p>All Articles</p>
            </NavLink>
          </li>
          <li>
            <NavLink to={"subscription"}>
              <p>Subscription</p>
            </NavLink>
          </li>
          <li>
            <NavLink to={"dashboard"}>
              <p>Dashboard</p>
            </NavLink>
          </li>
          <li>
            <NavLink to={"my-articles"}>
              <p>My Articles</p>
            </NavLink>
          </li>
          <li>
            <NavLink to={"premium-articles"}>
              <p>Premium Articles</p>
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end ">
        <label className="flex cursor-pointer items-center gap-2 mr-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
          </svg>
          <input
            type="checkbox"
            className="toggle"
            checked={theme === "dark"}
            onChange={() => setTheme(theme === "light" ? "dark" : "light")}
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </label>
        <a
          className="btn p-5 border-2 border-white bg-blue-950 text-white rounded-2xl  hover:bg-blue-900 transform ease-in"
          onClick={handlelogin}
        >
          {currentuser ? "Signout" : "Get Started"}
        </a>
      </div>
    </div>
  );
};

export default Navbar;
