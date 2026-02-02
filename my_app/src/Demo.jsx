import React, { Component } from "react";

class Demo extends Component {

  constructor(props) {
    super(props);
    // state initialize
    this.state = {
      message: "Hello"
    };
    console.log("Constructor call hua");
  }

  componentDidMount() {
    // mounting ke baad call hota hai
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

export default Demo;