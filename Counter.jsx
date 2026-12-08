import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 5 };
  }

  incrementCount = () => {
    this.setState(previous => ({ count: previous.count + 1 }));
  };

  render() {
    return (
      <section className="panel" aria-labelledby="counter-title">
        <h2 id="counter-title">Counter</h2>
        <p className="count" aria-live="polite">{this.state.count}</p>
        <button type="button" onClick={this.incrementCount}>Increment</button>
      </section>
    );
  }
}

export default Counter;
