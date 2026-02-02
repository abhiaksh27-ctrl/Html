import React, { Component } from "react";

class Message extends Component {

  componentWillUnmount() {
    console.log("Component is unmounted");
  }

  render() {
    return <h2>Hello React</h2>;
  }
}

export default Message;