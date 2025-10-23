import React from "react";
import { Link } from "react-router";
import chatting_icon from "/src/assets/chatting_icon.png"

const Header = () => {
  return (
    <>
      <div className="py-2 bg-gray-200">
        <div className="max-w-[1320px] m-auto">
          <div className="flex justify-between items-center">
            <div className="flex item-center justify-center gap-x-1">
              <img src={chatting_icon} alt="chatting_icon" className="w-[40px] h-[40px] m-auto" />
              <p className=" text-md font-bold ">Chatting App</p>
            </div>
          <div className="">
            <ul className="flex gap-x-8 items-center">
              <Link to={"/"}>
                <li>Home</li>
              </Link>
              <Link to={"/about"}>
                <li>About</li>
              </Link>
              <Link to={"/signup"}>
                <li>Signup</li>
              </Link>
              <Link to={"/login"}>
                <li>Login</li>
              </Link>
              <Link to={"/dashboard"}>
                <li>Dashboard</li>
              </Link>
            </ul>
          </div>
          <div className="">
            <button className="py-2 px-3 bg-gray-600 text-lg text-white rounded-lg ">Signup</button>
          </div>

          </div>
          
        </div>
      </div>
    </>
  );
};

export default Header;
