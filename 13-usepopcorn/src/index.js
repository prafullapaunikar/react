import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import StarRating from "./StarRating";

function Test() {
  const [rating, setRating] = useState(0);
  return (
    <div>
      <StarRating maxRating={5} onSetRating={setRating} />
      <p>The rating {rating} outside component</p>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <StarRating
      maxRating={5}
      messages={["Terrible", "Bad", "Oaky", "Good", "Excellent"]}
      defaultRating={3}
    />
    <Test /> */}
  </React.StrictMode>,
);
