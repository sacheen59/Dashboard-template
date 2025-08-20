import React from "react";
import { NavLink } from "react-router-dom";

const Navitem = ({ icon, label, link, handleLogout }) => {
  return (
    <li>
      <NavLink
        to={link}
        onClick={handleLogout}
        className={({ isActive }) =>
          `group flex items-center gap-4 cursor-pointer hover:text-primary-color
          ${isActive ? "text-primary-color" : "text-black"}
          `
        }
      >
        {icon}
        <span className="text-base tracking-[0.6px] font-[400] group:text-primary-color">
          {label}
        </span>
      </NavLink>
    </li>
  );
};

export default Navitem;
