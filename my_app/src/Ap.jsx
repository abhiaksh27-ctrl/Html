import React, { useState } from "react";
import { faker } from "@faker-js/faker";

 function Ap() {
  const [image, setImage] = useState(faker.image.urlPicsumPhotos());
  const [text, setText] = useState("Textcvc");

  const handleClick = () => {
    setImage(faker.image.urlPicsumPhotos());
    setText(faker.string.alpha({ length: 10 }));
  };

  return (
    <>
      <img src={image} alt="img" />
      <h1>{text}</h1>
      <button onClick={handleClick}>Change</button>
    </>
  );
}
export default Ap;