import React, { Component } from "react";

class CounterDisplayer extends Component {
  render() {
    return (
      <p>Clicked: {this.props.count} times</p>
    );
  }
}

export default CounterDisplayer;
