import React, { Component } from "react";

// STEP 1: Define what the state must look like
interface CounterState {
  count: number;
}

// STEP 2: Create a class component with props = {}, state = CounterState
class Counter extends Component<{}, CounterState> {
  // STEP 3: Initialize state with type checking
  state: CounterState = {
    count: 0,
  };

  // STEP 4: Typed increment method
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // STEP 5: render should return JSX
  render(): JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>

        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
