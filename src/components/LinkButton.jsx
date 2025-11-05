import React from "react";
import { Link } from "react-router-dom";

const LinkButton = ({ to, label }) => {
  return (
    <Link to={to} className="link-button">
      {label}
    </Link>
  );
};

export default LinkButton;
