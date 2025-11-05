import React from "react";

const ActionButton = ({ label, onClick, type = "button" }) => {
  return (
    <button type={type} onClick={onClick} className="action-button">
      {label}
    </button>
  );
};

export default ActionButton;
