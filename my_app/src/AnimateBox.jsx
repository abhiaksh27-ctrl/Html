import React, { Component } from "react";

class AnimateBox extends Component {
  constructor(props) {
    super(props);
    this.boxRef = React.createRef();
  }

  startAnimation = () => {
    const box = this.boxRef.current;

    box.style.transition = "all 1s ease";
    box.style.transform = "translateX(200px)";
    box.style.backgroundColor = "red";
  };

  render() {
    return (
      <div>
        <div
          ref={this.boxRef}
          style={{
            width: "100px",
            height: "100px",
            backgroundColor: "blue",
            marginBottom: "10px"
          }}
        ></div>

        <button onClick={this.startAnimation}>
          Animate Box
        </button>
      </div>
    );
  }
}

export default AnimateBox;