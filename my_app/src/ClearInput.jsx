import React, { Component } from "react";

class ClearInput extends Component {
  constructor(props) {
    super(props);
    this.inputRef = React.createRef();
  }

  clearText = () => {
    this.inputRef.current.value = ""; // input clear
  };

  render() {
    return (
      <div>
        <input type="text" ref={this.inputRef} placeholder="Type something" />
        <button onClick={this.clearText}>Clear</button>
      </div>
    );
  }
}

export default ClearInput;