import React from "react";
const MyButton = React.memo(({ onClick, children }) => {
  console.log("Button rendered");
  return (
    <button onClick={onClick}>
      {children}
    </button>
  );
});
export default MyButton;
