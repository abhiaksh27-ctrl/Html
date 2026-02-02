import React from "react";
import ReactDOM from "react-dom/client";
let head = React.createElement("h1",{className:"head",id:"demo",title:"react"},"Welcome To Js");
let root = ReactDOM.createRoot(document.getElementById("root"))
root.render(head)