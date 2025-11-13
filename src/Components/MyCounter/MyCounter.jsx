import { Component } from "react";
import CounterDisplayer from "./CounterDisplayer";
import EvenCounterDisplayer from "./EvenCounterDisplayer";

class MyCounter extends Component {
  constructor() {
    super();
    this.state = {
      clicks: 0,
    };
  }

  allClicksCounter = () => {
    this.setState(prevState => ({
      clicks: prevState.clicks + 1
    }));
  };

  render() {
    return (
      <div className="container">

        <button onClick={this.allClicksCounter}>Click Me</button>


        <CounterDisplayer count={this.state.clicks} />

        <EvenCounterDisplayer count={this.state.clicks} />
      </div>
    );
  }
}

export default MyCounter;
