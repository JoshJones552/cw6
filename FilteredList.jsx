import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = { search: '', type: 'All' };
  }

  onSearch = event => this.setState({ search: event.target.value.trim().toLowerCase() });
  onFilter = eventKey => this.setState({ type: eventKey });

  filterItem = item => {
    const matchesSearch = item.name.toLowerCase().includes(this.state.search);
    const matchesType = this.state.type === 'All' || item.type === this.state.type;
    return matchesSearch && matchesType;
  };

  render() {
    const filteredItems = (this.props.items || []).filter(this.filterItem);
    const title = this.state.type === 'Vegetable' ? 'Vegetables' : this.state.type;
    return (
      <section className="panel" aria-labelledby="produce-title">
        <h2 id="produce-title">Find Produce</h2>
        <div className="filter-controls">
          <label htmlFor="produce-search">Search produce</label>
          <input id="produce-search" type="search" onChange={this.onSearch} placeholder="Try apple" />
          <DropdownButton id="produce-type" title={`Type: ${title}`} onSelect={this.onFilter}>
            <MenuItem eventKey="All">All</MenuItem>
            <MenuItem eventKey="Fruit">Fruit</MenuItem>
            <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
          </DropdownButton>
        </div>
        <p className="result-count" aria-live="polite">{filteredItems.length} result{filteredItems.length === 1 ? '' : 's'}</p>
        <List items={filteredItems} />
      </section>
    );
  }
}

export default FilteredList;
