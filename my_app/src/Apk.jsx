import React, { useCallback, useState } from "react";

function Apk() {
  const [name, setName] = useState("Akshabhi");

  const sayHello = useCallback(() => {
    console.log("Hello " + name);
  }, [name]);

  return (
    <>
      <h2>{name}</h2>
      <button onClick={sayHello}>Say Hello</button>
      <button onClick={() => setName("Akshabhi")}>Change Name</button>
    </>
  );
}

export default Apk;