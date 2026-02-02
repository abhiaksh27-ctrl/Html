import React, { Component } from "react";

class Demo1 extends Component {

  constructor(props) {
    super(props);

    // state initialize
    this.state = {
      message: "Hello"
    };

    console.log("Constructor call hua");
  }

  // props ke basis par state update karne ke liye
  static getDerivedStateFromProps(props, state) {
    console.log("getDerivedStateFromProps call hua");

    // example: agar parent se message aaya ho
    if (props.newMessage && props.newMessage !== state.message) {
      return {
        message: props.newMessage
      };
    }

    // koi change nahi to null
    return null;
  }

  componentDidMount() {
    console.log("ComponentDidMount call hua");
    // yaha API call kar sakte hain
  }

  render() {
    console.log("Render call hua");
    return (
      <div>
        <h1>{this.state.message}</h1>
      </div>
    );
  }
}

export default Demo1;