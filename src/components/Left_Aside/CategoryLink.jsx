import React from "react";
import { NavLink } from "react-router";

const CategoryLink = ({ to, className, children }) => {
  return (
    <NavLink to={to} className={({isActive}) => isActive ? `bg-base-300 text-green-500 ${className}`: `${className}`}>
      {children}
    </NavLink>
  );
};

export default CategoryLink;
