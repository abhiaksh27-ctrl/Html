import React, { Component } from "react";

class UpdateDemo extends Component {

  constructor(props) {
    super(props);

    this.state = {
      count: 0
    };

    console.log("Constructor");
  }

  // 1️⃣ props se state update
  static getDerivedStateFromProps(props, state) {
    console.log("getDerivedStateFromProps");
    return null; // yaha state change nahi kar rahe
  }

  // 2️⃣ decide karega re-render hoga ya nahi
  shouldComponentUpdate(nextProps, nextState) {
    console.log("shouldComponentUpdate");

    if (nextState.count > 5) {
      return false; // 5 ke baad re-render nahi hoga
    }
    return true;
  }

  // 3️⃣ UI update
  render() {
    console.log("Render");
    return (
      <div>
        <h1>Count: {this.state.count}</h1>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }

  // 4️⃣ DOM update hone se just pehle
  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("getSnapshotBeforeUpdate");
    return prevState.count; // previous count return
  }

  // 5️⃣ update ke baad call hota hai
  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log("componentDidUpdate");
    console.log("Previous count:", snapshot);
  }
}

export default UpdateDemo;