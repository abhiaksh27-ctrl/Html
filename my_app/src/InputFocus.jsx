import React, { useRef } from "react";

function InputFocus() {
  const inputRef = useRef(null); // creating ref

  const focusInput = () => {
    inputRef.current.focus(); // accessing DOM element
  };

  return (
    <div>
      <input type="text" ref={inputRef} />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

export default InputFocus;