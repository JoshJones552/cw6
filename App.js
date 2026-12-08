import React, { Component } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

const produce = [
  { id: 'apple', name: 'Apple', type: 'Fruit' },
  { id: 'banana', name: 'Banana', type: 'Fruit' },
  { id: 'carrot', name: 'Carrot', type: 'Vegetable' },
  { id: 'broccoli', name: 'Broccoli', type: 'Vegetable' },
  { id: 'orange', name: 'Orange', type: 'Fruit' },
  { id: 'spinach', name: 'Spinach', type: 'Vegetable' },
];

class App extends Component {
  render() {
    return (
      <main className="app-shell">
        <header className="site-header"><p className="eyebrow">CW-06 · React</p><h1>Build. Test. Defend.</h1><p>Practice components, state, props, and filtering.</p></header>
        <HelloWorld />
        <Counter />
        <FilteredList items={produce} />
        <footer>React practice · CW-06</footer>
      </main>
    );
  }
}

export default App;
