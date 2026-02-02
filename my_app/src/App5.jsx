import React, { Component } from "react";
import Message from "./Message";

class App5 extends Component {
  state = { show: true };

  render() {
    return (
      <div>
        <button onClick={() => this.setState({ show: false })}>
          Remove Component
        </button>

        {this.state.show && <Message />}
      </div>
    );
  }
}

export default App5;