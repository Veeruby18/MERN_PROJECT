"use client";
import React from "react";
import { useState } from "react";

const Navbar = () => {
  const [toggleProfile, setToggleProfile] = useState(false);

  return (
    <div className="mx-auto w-[80%] xl:w-[1200px]">
      <div className="flex justify-between my-[20px] items-center px-8 navbar-header rounded-[10px]">
        <div>
          <h1 className="text-[34px] font-[700] text-gray-800">MEMORIES</h1>
        </div>
        {!toggleProfile ? (
          <div className="flex gap-6">
            <p className="rounded-[20px] bg-violet-400 flex justify-center px-3">J</p>
            <h2>JavaScript Mastery</h2>
            <button className="font-medium px-4 bg-[rgba(223,37,84,1)] py-1 cursor-pointer text-[14px] text-white rounded-[5px]">sign out</button>
          </div>
        ) : (
          <div>
            <button className="font-medium px-4 bg-pink-600 py-1 cursor-pointer text-[14px] text-white rounded-[5px]" >Sign In</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
