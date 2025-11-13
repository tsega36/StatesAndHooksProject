import React, { Component } from "react";

class EvenCounterDisplayer extends Component {
  render() {
    const { count } = this.props;

    // If odd then it shows previous even number
    const evenCount = count % 2 === 0 ? count : count - 1;

    return (
      <p>Clicked: {evenCount} times (even count)</p>
    );
  }
}

export default EvenCounterDisplayer;
