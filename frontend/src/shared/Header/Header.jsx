import React, { useState } from "react";
import logoImage from "../../assets/logo.png";
import profileImage from "../../assets/images/profile.jpg";
import { Search, Mail, Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Header = () => {
  return (
    <>
      <header className="h-[61px] w-full flex justify-between items-center px-4 md:px-8 gap-24 border-b border-b-gray-light fixed top-0 z-10">
        <div className="flex items-center gap-2 md:w-[8rem] xl:w-[16rem]">
          <img src={logoImage} alt="logo-image" height={"40px"} />
          <span className="text-2xl leading-[40px] tracking-[0.5px] font-[600] ">
            ClarityUI
          </span>
        </div>
        <div className="flex-[3] flex items-center justify-center gap-0 ps-4 border-1 border-gray-light rounded-[8px]">
          <Search className="h-[22px] text-gray-color cursor-pointer" />
          <input
            type="text"
            placeholder="Type to search"
            className="w-full border-none outline-none py-[0.5rem] px-[1rem] font-[400] text-gray-color text-[1rem] leading-[24px] tracking-[0.5px]"
          />
        </div>
        <div className="flex justify-end items-center gap-8">
          <div className="relative">
            <Mail className=" text-gray-color cursor-pointer" />
            <Badge className="h-4 min-w-4 rounded-full px-1 font-mono tabular-nums absolute top-[-6px] right-[-6px]">
              2
            </Badge>
          </div>
          <div className="relative">
            <Bell className=" text-gray-color cursor-pointer" />
            <div className="h-[8px] w-[8px] bg-primary-color rounded-full absolute top-0 right-1" />
          </div>
          <div className="h-[40px] w-[40px] rounded-full">
            <img
              src={profileImage}
              alt="profile-image"
              className="h-full w-full rounded-full"
            />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
